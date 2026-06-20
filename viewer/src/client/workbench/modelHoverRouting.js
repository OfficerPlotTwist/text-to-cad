// Routes a single model-hover signal from the viewer picking hook into the two
// hover state buckets the workbench tracks: a part-surface highlight
// (hoveredModelPartId) versus a topology face/edge overlay highlight
// (hoveredModelReferenceId).
//
// The picking hook emits one id whose namespace depends on what it resolved, so
// it also reports a `kind` discriminator ("part" | "reference"). Without honoring
// the kind, a part id leaks into the reference bucket (matching nothing) and
// part hover silently stops highlighting.

export function resolveModelHoverState({
  id,
  kind,
  inAssemblyMode = false,
  resolveAssemblyPartId
} = {}) {
  const normalizedId = String(id || "").trim();
  if (!normalizedId) {
    return { partId: "", referenceId: "" };
  }
  if (kind === "part") {
    const partId = inAssemblyMode && typeof resolveAssemblyPartId === "function"
      ? String(resolveAssemblyPartId(normalizedId) || "").trim()
      : normalizedId;
    return { partId, referenceId: "" };
  }
  return { partId: "", referenceId: normalizedId };
}
