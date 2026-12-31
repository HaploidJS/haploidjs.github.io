import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { parseChangelog } from "./build-changelog.mjs";
import { extractExports } from "./build-api-index.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const changelogSource = fs.readFileSync(
  path.join(__dirname, "vendor/haploid-CHANGELOG.md"),
  "utf8",
);
const indexSource = fs.readFileSync(
  path.join(__dirname, "vendor/haploid-index.d.ts"),
  "utf8",
);

test("vendored framework sources are present and parsable", () => {
  const releases = parseChangelog(changelogSource);

  assert.ok(
    releases.length >= 10,
    "changelog snapshot should contain the release history",
  );
  assert.match(releases[0].version, /^v?\d+\.\d+/);
  assert.ok(releases.some((release) => release.entries.length > 0));

  const entries = extractExports(indexSource);

  assert.ok(
    entries.length >= 40,
    "api snapshot should expose the public export surface",
  );
});
