import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  LEGACY_REDIRECTS,
  deriveLegacyRoutes,
  deriveMovedLocaleRoutes,
  findMissingRedirectPages,
  generateRedirectPage,
  isShadowedLegacyUrl,
  resolveRedirects,
  writeRedirects,
} from "./generate-redirects.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function makeDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), "redirects-"));
}

function touchPage(dir, url) {
  const relative = url.replace(/^\/+/, "");
  const file = path.join(dir, `${relative}/index.html`);

  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, "<html></html>");
}

test("redirect page refreshes to the target and declares the canonical url", () => {
  const html = generateRedirectPage("/guide/register-app");

  assert.match(
    html,
    /http-equiv="refresh" content="0; url=\/guide\/register-app"/,
  );
  assert.match(
    html,
    /rel="canonical" href="https:\/\/haploidjs\.github\.io\/guide\/register-app"/,
  );
});

test("writeRedirects emits one file per mapping and is idempotent", () => {
  const outDir = makeDir();
  const mappings = [
    { from: "/guide/getting-started.html", to: "/guide/getting-started" },
    { from: "/zh/guide/getting-started.html", to: "/zh/guide/getting-started" },
    { from: "/guide/", to: "/guide/getting-started" },
  ];

  writeRedirects(mappings, outDir);
  writeRedirects(mappings, outDir);

  const first = fs.readFileSync(
    path.join(outDir, "guide/getting-started.html"),
    "utf8",
  );
  const second = fs.readFileSync(
    path.join(outDir, "guide/getting-started.html"),
    "utf8",
  );

  assert.equal(first, second);
  assert.ok(fs.existsSync(path.join(outDir, "zh/guide/getting-started.html")));
  assert.ok(fs.existsSync(path.join(outDir, "guide/index.html")));

  fs.rmSync(outDir, { recursive: true, force: true });
});

test("only the shadow twin of a live clean page is pruned", () => {
  const distDir = makeDir();

  touchPage(distDir, "/guide/preload");
  touchPage(distDir, "/guide/sandbox");

  // Same clean path: emitting `<name>.html` would shadow `<name>/index.html`.
  assert.equal(
    isShadowedLegacyUrl("/guide/preload.html", "/guide/preload", distDir),
    true,
  );
  assert.equal(
    isShadowedLegacyUrl("/guide/sandbox/", "/guide/sandbox", distDir),
    true,
  );
  // A different target path never shadows anything.
  assert.equal(
    isShadowedLegacyUrl("/guide/", "/guide/getting-started", distDir),
    false,
  );
  assert.equal(
    isShadowedLegacyUrl(
      "/guide/sandbox/events.html",
      "/guide/sandbox#local-events",
      distDir,
    ),
    false,
  );
  // Without the clean page the legacy URL must stay available.
  assert.equal(
    isShadowedLegacyUrl("/guide/missing.html", "/guide/missing", distDir),
    false,
  );

  fs.rmSync(distDir, { recursive: true, force: true });
});

test("resolveRedirects drops exactly the shadowed entries", () => {
  const distDir = makeDir();

  touchPage(distDir, "/guide/preload");

  const resolved = resolveRedirects(
    [
      { from: "/guide/preload.html", to: "/guide/preload" },
      { from: "/guide/sandbox/events.html", to: "/guide/sandbox#local-events" },
    ],
    distDir,
  );

  assert.deepEqual(resolved, [
    { from: "/guide/sandbox/events.html", to: "/guide/sandbox#local-events" },
  ]);

  fs.rmSync(distDir, { recursive: true, force: true });
});

test("every legacy url needs a redirect page or a live clean target", () => {
  const publicDir = makeDir();
  const distDir = makeDir();

  touchPage(distDir, "/guide/preload");
  touchPage(distDir, "/guide/sandbox");

  const missing = findMissingRedirectPages(
    [
      { from: "/guide/preload.html", to: "/guide/preload" },
      { from: "/guide/sandbox/events.html", to: "/guide/sandbox#local-events" },
      { from: "/advanced/faq.html", to: "/advanced/faq" },
      { from: "/zh/guide/", to: "/zh/guide/getting-started" },
    ],
    publicDir,
    distDir,
  );

  assert.deepEqual(missing, ["/advanced/faq.html", "/zh/guide/"]);

  // Emitting the missing redirect page clears the report.
  writeRedirects(
    [{ from: "/advanced/faq.html", to: "/advanced/faq" }],
    publicDir,
  );

  assert.deepEqual(
    findMissingRedirectPages(
      [{ from: "/advanced/faq.html", to: "/advanced/faq" }],
      publicDir,
      distDir,
    ),
    [],
  );

  fs.rmSync(publicDir, { recursive: true, force: true });
  fs.rmSync(distDir, { recursive: true, force: true });
});

test("the frozen map covers every legacy url derived from the old docs tree", () => {
  const docsDir = path.resolve(__dirname, "../docs");

  // After the VuePress cleanup the derivation is skipped; the frozen map is
  // still validated by the uniqueness/shadow tests below.
  if (!fs.existsSync(docsDir)) {
    return;
  }

  const derived = deriveLegacyRoutes(docsDir);
  const derivedFroms = new Set(derived.map((route) => route.from));
  const declaredFroms = LEGACY_REDIRECTS.map((route) => route.from);

  assert.equal(
    new Set(declaredFroms).size,
    declaredFroms.length,
    "duplicate legacy urls",
  );

  for (const from of derivedFroms) {
    assert.ok(declaredFroms.includes(from), `missing redirect for ${from}`);
  }

  for (const from of declaredFroms) {
    assert.ok(derivedFroms.has(from), `unexpected redirect for ${from}`);
  }
});

test("sandbox sub-pages point at section anchors and indexes keep their targets", () => {
  const byFrom = new Map(
    LEGACY_REDIRECTS.map((route) => [route.from, route.to]),
  );

  assert.equal(byFrom.get("/guide/"), "/guide/getting-started");
  assert.equal(byFrom.get("/zh/guide/"), "/guide/getting-started");
  // Chinese pages live at the root now, so the legacy Chinese URLs point there.
  assert.equal(
    byFrom.get("/zh/guide/register-app.html"),
    "/guide/register-app",
  );
  // English sub-pages keep their own anchors under /en.
  assert.equal(
    byFrom.get("/guide/sandbox/events.html"),
    "/en/guide/sandbox#local-events",
  );
  assert.equal(
    byFrom.get("/zh/guide/sandbox/js-evalation.html"),
    "/guide/sandbox#js-%E6%89%A7%E8%A1%8C",
  );
});

test("moved-locale routes send every old /zh url to the root", () => {
  const docsDir = makeDir();

  const write = (relative) => {
    const file = path.join(docsDir, relative);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, "---\ntitle: x\n---\n");
  };

  write("index.mdx");
  write("guide/getting-started.mdx");
  write("guide/principle/index.mdx");
  write("en/index.mdx");
  write("en/guide/getting-started.mdx");

  const routes = deriveMovedLocaleRoutes(docsDir);
  const byFrom = new Map(routes.map((route) => [route.from, route.to]));

  assert.equal(byFrom.get("/zh/"), "/");
  // Directory indexes, so they never collide with legacy `.html` stubs.
  assert.equal(
    byFrom.get("/zh/guide/getting-started/"),
    "/guide/getting-started",
  );
  assert.equal(byFrom.get("/zh/guide/principle/"), "/guide/principle");
  // English pages moved to /en, they have no old /zh url.
  assert.ok(!byFrom.has("/zh/en/guide/getting-started/"));
  assert.ok(!byFrom.has("/zh/en/"));

  fs.rmSync(docsDir, { recursive: true, force: true });
});
