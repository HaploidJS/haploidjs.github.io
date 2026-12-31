import test from "node:test";
import assert from "node:assert/strict";

import { extractExports } from "./build-api-index.mjs";

const FIXTURE = `
export { AppState } from './App';
export type { LifecycleEvent, LifecycleHistory } from './Lifecycle';
export { type Transformable, normalizeTransformable } from './utils/Transformable';
export * from './Container';
`;

test("collects named value and type exports with their source module", () => {
  const entries = extractExports(FIXTURE);

  assert.deepEqual(entries, [
    { name: "AppState", kind: "value", module: "./App" },
    { name: "LifecycleEvent", kind: "type", module: "./Lifecycle" },
    { name: "LifecycleHistory", kind: "type", module: "./Lifecycle" },
    { name: "Transformable", kind: "type", module: "./utils/Transformable" },
    {
      name: "normalizeTransformable",
      kind: "value",
      module: "./utils/Transformable",
    },
    { name: "*", kind: "wildcard", module: "./Container" },
  ]);
});

test("rejects input without any export declaration", () => {
  assert.throws(
    () => extractExports("declare const x: number;"),
    /no exports/i,
  );
});
