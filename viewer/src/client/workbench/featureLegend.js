// Pure helpers that turn parsed sidecar features + an assembly label->partIds
// index into legend rows for the Feature Legend panel. No React, no Three.js.

export function buildLegendRows(features, labelToPartIds) {
  const index = labelToPartIds && typeof labelToPartIds === "object" ? labelToPartIds : {};
  return (Array.isArray(features) ? features : []).map((f) => ({
    id: f.id,
    label: f.label || f.id,
    kind: f.kind === "cut" ? "cut" : "add",
    color: f.color || "",
    partIds: Array.isArray(index[f.id]) ? index[f.id].filter(Boolean) : [],
  }));
}

function dedupe(ids) {
  return Array.from(new Set(ids.filter(Boolean)));
}

export function ghostPartIds(rows) {
  return dedupe((rows || []).filter((r) => r.kind === "cut").flatMap((r) => r.partIds));
}

export function allPartIds(rows) {
  return dedupe((rows || []).flatMap((r) => r.partIds));
}
