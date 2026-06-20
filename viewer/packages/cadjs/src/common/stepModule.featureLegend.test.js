import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeStepModuleDefinition } from "./stepModule.js";

test("normalizeFeatures surfaces kind and color", () => {
  const def = normalizeStepModuleDefinition({
    manifest: {
      schemaVersion: 1,
      features: {
        base_plate: { label: "Base plate", kind: "add", color: "#4E79A7" },
        vent_hole: { label: "Vent hole", kind: "cut", color: "#F28E2B" },
      },
    },
  });
  const byId = Object.fromEntries(def.features.map((f) => [f.id, f]));
  assert.equal(byId.base_plate.kind, "add");
  assert.equal(byId.base_plate.color, "#4E79A7");
  assert.equal(byId.vent_hole.kind, "cut");
});

test("normalizeView reads manifest.view with defaults", () => {
  const def = normalizeStepModuleDefinition({
    manifest: { schemaVersion: 1, view: { colorMode: "diagnostic", ghostCutters: true } },
  });
  assert.equal(def.view.colorMode, "diagnostic");
  assert.equal(def.view.ghostCutters, true);
});

test("normalizeView falls back when manifest.view is absent", () => {
  const def = normalizeStepModuleDefinition({ manifest: { schemaVersion: 1 } });
  assert.equal(def.view.ghostCutters, false);
  assert.equal(def.view.colorMode, "");
});
