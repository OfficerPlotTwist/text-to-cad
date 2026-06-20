import { test } from "node:test";
import assert from "node:assert/strict";
import { buildLegendRows, ghostPartIds, allPartIds } from "./featureLegend.js";

const FEATURES = [
  { id: "base_plate", label: "Base plate", kind: "add", color: "#4E79A7" },
  { id: "vent_hole", label: "Vent hole", kind: "cut", color: "#F28E2B" },
  { id: "missing", label: "Missing", kind: "add", color: "#59A14F" },
];
const LABEL_TO_PARTS = { base_plate: ["o1"], vent_hole: ["o2"] };

test("buildLegendRows binds partIds by feature id == tree label", () => {
  const rows = buildLegendRows(FEATURES, LABEL_TO_PARTS);
  assert.deepEqual(rows.map((r) => r.id), ["base_plate", "vent_hole", "missing"]);
  assert.deepEqual(rows[0].partIds, ["o1"]);
  assert.deepEqual(rows[1].partIds, ["o2"]);
  assert.deepEqual(rows[2].partIds, []); // no matching tree label
});

test("ghostPartIds returns only cut-kind partIds", () => {
  const rows = buildLegendRows(FEATURES, LABEL_TO_PARTS);
  assert.deepEqual(ghostPartIds(rows), ["o2"]);
});

test("allPartIds dedupes across rows", () => {
  const rows = buildLegendRows(
    [{ id: "a", label: "a", kind: "add", color: "#000000" },
     { id: "b", label: "b", kind: "cut", color: "#111111" }],
    { a: ["o1", "o2"], b: ["o2"] }
  );
  assert.deepEqual(allPartIds(rows).sort(), ["o1", "o2"]);
});
