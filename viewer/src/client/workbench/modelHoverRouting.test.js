import assert from "node:assert/strict";
import { test } from "node:test";

import { resolveModelHoverState } from "./modelHoverRouting.js";

test("part-kind hover routes to the part bucket in non-assembly mode (regression)", () => {
  // The picking hook returns a partId on AUTO hover; in single-part STEP mode it
  // must populate hoveredModelPartId, not the reference bucket.
  const state = resolveModelHoverState({ id: "__model__", kind: "part", inAssemblyMode: false });
  assert.deepEqual(state, { partId: "__model__", referenceId: "" });
});

test("reference-kind hover routes to the reference bucket", () => {
  const state = resolveModelHoverState({ id: "face:12", kind: "reference", inAssemblyMode: false });
  assert.deepEqual(state, { partId: "", referenceId: "face:12" });
});

test("part-kind hover resolves the assembly part id in assembly mode", () => {
  const state = resolveModelHoverState({
    id: "occ.3.leaf",
    kind: "part",
    inAssemblyMode: true,
    resolveAssemblyPartId: (pickedId) => `resolved:${pickedId}`
  });
  assert.deepEqual(state, { partId: "resolved:occ.3.leaf", referenceId: "" });
});

test("empty id clears both buckets", () => {
  assert.deepEqual(resolveModelHoverState({ id: "", kind: "part" }), { partId: "", referenceId: "" });
  assert.deepEqual(resolveModelHoverState({ id: "  ", kind: "reference" }), { partId: "", referenceId: "" });
});

test("unknown kind defaults to a reference (back-compat with existing callers)", () => {
  const state = resolveModelHoverState({ id: "edge:7" });
  assert.deepEqual(state, { partId: "", referenceId: "edge:7" });
});
