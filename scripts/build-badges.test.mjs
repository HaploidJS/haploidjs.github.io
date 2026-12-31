import test from "node:test";
import assert from "node:assert/strict";

import {
  ciStatus,
  formatCount,
  renderBadge,
  textWidth,
} from "./build-badges.mjs";

test("formats counts with a compact suffix", () => {
  assert.equal(formatCount(305), "305");
  assert.equal(formatCount(1234), "1.2k");
  assert.equal(formatCount(12000), "12k");
  assert.equal(formatCount(1_200_000), "1.2m");
  assert.equal(formatCount(Number.NaN), null);
});

test("maps a workflow run onto one status word", () => {
  assert.equal(
    ciStatus([{ status: "completed", conclusion: "success" }]),
    "passing",
  );
  assert.equal(
    ciStatus([{ status: "completed", conclusion: "failure" }]),
    "failing",
  );
  assert.equal(
    ciStatus([{ status: "in_progress", conclusion: null }]),
    "running",
  );
  assert.equal(
    ciStatus([{ status: "completed", conclusion: "skipped" }]),
    "skipped",
  );
  assert.equal(
    ciStatus([{ status: "completed", conclusion: "mystery" }]),
    null,
  );
  assert.equal(ciStatus([]), null);
  assert.equal(ciStatus(undefined), null);
});

test("renders a 24px badge with the value and label escaped", () => {
  const svg = renderBadge({ label: "npm", value: "v2.1.0", theme: "dark" });

  assert.match(svg, /height="24"/);
  assert.match(svg, /rx="4"/);
  assert.match(svg, />npm<\/text>/);
  assert.match(svg, />v2\.1\.0<\/text>/);
  assert.match(svg, /aria-label="npm: v2\.1\.0"/);

  const escaped = renderBadge({
    label: "a & b",
    value: "<script>",
    theme: "light",
  });
  assert.match(escaped, /a &amp; b/);
  assert.match(escaped, /&lt;script&gt;/);
  assert.ok(!escaped.includes("<script>"));
});

test("accent colour is applied to the value only", () => {
  const svg = renderBadge({
    label: "CI",
    value: "passing",
    theme: "dark",
    accent: true,
  });
  assert.match(svg, /fill="#ff8a3d"[^>]*>passing</);
  assert.match(svg, /fill="#9aa4b2"[^>]*>CI</);
});

test("badge width grows with the text it carries", () => {
  const short = renderBadge({ label: "CI", value: "ok" });
  const long = renderBadge({ label: "npm / month", value: "305" });

  const widthOf = (svg) => Number(svg.match(/width="(\d+)"/)[1]);
  assert.ok(widthOf(long) > widthOf(short));
  assert.ok(textWidth("npm / month") > textWidth("CI"));
});
