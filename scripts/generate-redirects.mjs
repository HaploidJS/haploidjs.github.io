import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Complete legacy (VuePress) -> current URL map.
 *
 * The list is frozen so the guarantee survives the removal of the old
 * `docs/` tree. Every entry is either emitted as a redirect page or pruned
 * because its clean target already has a real page (see isShadowedLegacyUrl).
 *
 * The default locale is Chinese: Chinese pages live at the root, English pages
 * under `/en`. Legacy Chinese URLs therefore target root paths; legacy English
 * `.html` URLs stay shadowed by the Chinese clean page (retargeting them to
 * `/en` would shadow that page and bounce readers out of their language).
 */
export const LEGACY_REDIRECTS = [
  // Advanced guides.
  { from: "/advanced/cdn-escape.html", to: "/advanced/cdn-escape" },
  { from: "/advanced/css-process.html", to: "/advanced/css-process" },
  { from: "/advanced/custom-container.html", to: "/advanced/custom-container" },
  { from: "/advanced/destroy.html", to: "/advanced/destroy" },
  { from: "/advanced/faq.html", to: "/advanced/faq" },
  { from: "/advanced/nest.html", to: "/advanced/nest" },
  { from: "/advanced/plug-in.html", to: "/advanced/plug-in" },
  { from: "/advanced/resource-fetch.html", to: "/advanced/resource-fetch" },
  { from: "/advanced/restorability.html", to: "/advanced/restorability" },
  { from: "/advanced/timeouts.html", to: "/advanced/timeouts" },
  // Guide index pages moved to the first guide page.
  { from: "/guide/", to: "/guide/getting-started" },
  { from: "/zh/guide/", to: "/guide/getting-started" },
  // Guides.
  {
    from: "/guide/async-navigation-cancelation.html",
    to: "/guide/async-navigation-cancelation",
  },
  { from: "/guide/getting-started.html", to: "/guide/getting-started" },
  { from: "/guide/keep-alive.html", to: "/guide/keep-alive" },
  {
    from: "/guide/migration-from-single-spa.html",
    to: "/guide/migration-from-single-spa",
  },
  { from: "/guide/preload.html", to: "/guide/preload" },
  {
    from: "/guide/principle/concurrent-scheduling.html",
    to: "/guide/principle/concurrent-scheduling",
  },
  { from: "/guide/register-app.html", to: "/guide/register-app" },
  {
    from: "/guide/router-dead-loop-detect.html",
    to: "/guide/router-dead-loop-detect",
  },
  {
    from: "/zh/guide/async-navigation-cancelation.html",
    to: "/guide/async-navigation-cancelation",
  },
  { from: "/zh/guide/getting-started.html", to: "/guide/getting-started" },
  { from: "/zh/guide/keep-alive.html", to: "/guide/keep-alive" },
  {
    from: "/zh/guide/migration-from-single-spa.html",
    to: "/guide/migration-from-single-spa",
  },
  { from: "/zh/guide/preload.html", to: "/guide/preload" },
  {
    from: "/zh/guide/principle/concurrent-scheduling.html",
    to: "/guide/principle/concurrent-scheduling",
  },
  { from: "/zh/guide/register-app.html", to: "/guide/register-app" },
  {
    from: "/zh/guide/router-dead-loop-detect.html",
    to: "/guide/router-dead-loop-detect",
  },
  { from: "/zh/advanced/cdn-escape.html", to: "/advanced/cdn-escape" },
  { from: "/zh/advanced/css-process.html", to: "/advanced/css-process" },
  {
    from: "/zh/advanced/custom-container.html",
    to: "/advanced/custom-container",
  },
  { from: "/zh/advanced/destroy.html", to: "/advanced/destroy" },
  { from: "/zh/advanced/faq.html", to: "/advanced/faq" },
  { from: "/zh/advanced/nest.html", to: "/advanced/nest" },
  { from: "/zh/advanced/plug-in.html", to: "/advanced/plug-in" },
  { from: "/zh/advanced/resource-fetch.html", to: "/advanced/resource-fetch" },
  { from: "/zh/advanced/restorability.html", to: "/advanced/restorability" },
  { from: "/zh/advanced/safe-mode.html", to: "/advanced/safe-mode" },
  { from: "/zh/advanced/timeouts.html", to: "/advanced/timeouts" },
  // Legacy sandbox pages merged into one page; the anchors point at sections.
  { from: "/guide/sandbox/", to: "/guide/sandbox" },
  { from: "/guide/sandbox/dom-visit.html", to: "/en/guide/sandbox#dom-access" },
  {
    from: "/guide/sandbox/env-proxy.html",
    to: "/en/guide/sandbox#environment-proxy",
  },
  { from: "/guide/sandbox/events.html", to: "/en/guide/sandbox#local-events" },
  {
    from: "/guide/sandbox/js-evalation.html",
    to: "/en/guide/sandbox#js-execution",
  },
  { from: "/zh/guide/sandbox/", to: "/guide/sandbox" },
  {
    from: "/zh/guide/sandbox/dom-visit.html",
    to: "/guide/sandbox#dom-%E8%AE%BF%E9%97%AE",
  },
  {
    from: "/zh/guide/sandbox/env-proxy.html",
    to: "/guide/sandbox#%E7%8E%AF%E5%A2%83%E4%BB%A3%E7%90%86",
  },
  {
    from: "/zh/guide/sandbox/events.html",
    to: "/guide/sandbox#%E6%9C%AC%E5%9C%B0%E4%BA%8B%E4%BB%B6",
  },
  {
    from: "/zh/guide/sandbox/js-evalation.html",
    to: "/guide/sandbox#js-%E6%89%A7%E8%A1%8C",
  },
];

function listMarkdownFiles(dir) {
  const files = [];

  if (!fs.existsSync(dir)) {
    return files;
  }

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const absolute = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...listMarkdownFiles(absolute));
    } else if (/\.mdx?$/.test(entry.name)) {
      files.push(absolute);
    }
  }

  return files;
}

/**
 * Derive the legacy VuePress URLs from an old docs tree (English at the root,
 * Chinese under /zh). `README.md` becomes the directory index, every other
 * page keeps its `.html` suffix. Locale landings (`/`, `/zh/`) are skipped
 * because the new landings share their paths.
 */
export function deriveLegacyRoutes(docsDir) {
  const routes = [];

  for (const file of listMarkdownFiles(docsDir)) {
    const relative = path
      .relative(docsDir, file)
      .replace(/\\/g, "/")
      .replace(/\.mdx?$/, "");
    const zh = relative === "zh" || relative.startsWith("zh/");
    const base = zh ? relative.replace(/^zh\/?/, "") : relative;

    if (base === "" || base === "README") {
      continue;
    }

    const isIndex = base.endsWith("/README");
    const cleanBase = isIndex ? base.slice(0, -"/README".length) : base;

    routes.push({
      from: `${zh ? "/zh" : ""}/${cleanBase}${isIndex ? "/" : ".html"}`,
      to: `${zh ? "/zh" : ""}/${cleanBase}`,
    });
  }

  return routes;
}

/**
 * The default locale moved from English to Chinese, so every Chinese page's
 * old `/zh/...` URL now points at the root. Derived from the content tree so
 * a new page gets its redirect automatically.
 *
 * Every entry is emitted as a directory index (`/zh/x/` -> `index.html`), so
 * it never collides with the legacy `.html` stubs that live in the same
 * directory, and both `/zh/x` and `/zh/x/` resolve.
 */
export function deriveMovedLocaleRoutes(docsDir) {
  const routes = [];

  for (const file of listMarkdownFiles(docsDir)) {
    const relative = path
      .relative(docsDir, file)
      .replace(/\\/g, "/")
      .replace(/\.mdx?$/, "");

    if (relative === "en" || relative.startsWith("en/")) {
      continue;
    }

    const clean = relative.replace(/(^|\/)index$/, "");

    routes.push({
      from: clean === "" ? "/zh/" : `/zh/${clean}/`,
      to: clean === "" ? "/" : `/${clean}`,
    });
  }

  return routes;
}

export function generateRedirectPage(target) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta http-equiv="refresh" content="0; url=${target}" />
    <link rel="canonical" href="https://haploidjs.github.io${target}" />
    <title>Redirecting…</title>
  </head>
  <body>
    <p>
      This page moved to <a href="${target}">${target}</a>.
    </p>
  </body>
</html>
`;
}

/**
 * A legacy `<name>.html` (or `/<name>/`) URL is the shadow twin of the clean
 * `/<name>` page: GitHub Pages would serve the redirect instead of the
 * directory index, trapping the clean URL in a self-redirect loop. Such
 * entries are skipped; the clean page itself carries the traffic.
 */
export function isShadowedLegacyUrl(from, to, distDir) {
  const cleanFrom = from
    .replace(/^\/+/, "")
    .replace(/\.html$/, "")
    .replace(/\/$/, "");
  const cleanTarget = to.split("#")[0].replace(/^\/+/, "");

  if (cleanFrom !== cleanTarget) {
    return false;
  }

  return fs.existsSync(path.join(distDir, `${cleanTarget}/index.html`));
}

export function writeRedirects(mappings, outDir) {
  for (const { from, to } of mappings) {
    let relative = from.replace(/^\/+/, "");

    if (relative.endsWith("/")) {
      relative += "index.html";
    }

    const file = path.join(outDir, relative);

    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, generateRedirectPage(to));
  }
}

/** Drop entries whose legacy URL would shadow an already-built clean page. */
export function resolveRedirects(routes, distDir) {
  return routes.filter(
    ({ from, to }) => !isShadowedLegacyUrl(from, to, distDir),
  );
}

/**
 * Every legacy URL must end up usable: either it has an emitted redirect page,
 * or its clean target is a real page in the build.
 */
export function findMissingRedirectPages(routes, publicDir, distDir) {
  const missing = [];

  for (const { from, to } of routes) {
    let relative = from.replace(/^\/+/, "");

    if (relative.endsWith("/")) {
      relative += "index.html";
    }

    if (fs.existsSync(path.join(publicDir, relative))) {
      continue;
    }

    const cleanTarget = to.split("#")[0].replace(/^\/+/, "");

    if (!fs.existsSync(path.join(distDir, `${cleanTarget}/index.html`))) {
      missing.push(from);
    }
  }

  return missing;
}

function main(argv) {
  const outDir =
    argv[2] && !argv[2].startsWith("--") ? argv[2] : path.resolve("public");
  const distDir = argv.includes("--dist")
    ? path.resolve(argv[argv.indexOf("--dist") + 1])
    : path.resolve("dist");

  const legacy = resolveRedirects(LEGACY_REDIRECTS, distDir);
  const moved = resolveRedirects(
    deriveMovedLocaleRoutes(path.resolve("src/content/docs")),
    distDir,
  );

  writeRedirects([...legacy, ...moved], outDir);
  console.log(
    `redirects written to ${outDir}: ${legacy.length} legacy page(s), ${
      LEGACY_REDIRECTS.length - legacy.length
    } shadowed by clean pages, ${moved.length} moved-locale page(s)`,
  );
}

const isMain =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  main(process.argv);
}
