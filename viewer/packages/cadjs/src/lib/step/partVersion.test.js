import assert from "node:assert/strict";
import { test } from "node:test";

import { resolvePartVersion } from "./partVersion.js";

test("an explicit manifest version wins over the file name", () => {
  assert.equal(
    resolvePartVersion({ entry: { file: "versions/v18_joined.step" }, manifest: { version: "2.3" } }),
    "2.3"
  );
  assert.equal(resolvePartVersion({ manifest: { version: 5 } }), "5");
});

test("parses a vNN token from the file name when there is no manifest version", () => {
  assert.equal(resolvePartVersion({ entry: { file: "versions/v18_joined-ports.step" } }), "v18");
  assert.equal(resolvePartVersion({ entry: { file: "bracket_v3.step" } }), "v3");
  assert.equal(resolvePartVersion({ entry: { name: "V07-final.step" } }), "v7");
});

test("returns null when no version can be resolved", () => {
  assert.equal(resolvePartVersion({ entry: { file: "plate.features.step" } }), null);
  assert.equal(resolvePartVersion({}), null);
  assert.equal(resolvePartVersion(), null);
});

test("does not treat a v inside a word as a version token", () => {
  assert.equal(resolvePartVersion({ entry: { file: "cover_revA.step" } }), null);
  assert.equal(resolvePartVersion({ entry: { file: "valve.step" } }), null);
});
