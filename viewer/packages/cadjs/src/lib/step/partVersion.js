// Resolves the loaded model's version label for display beside the tree header.
// Prefers an explicit `version` field on the feature/manifest sidecar; otherwise
// parses a `vNN` token from the file name (matching the vNN_name versioning
// convention). Returns null when no version can be determined.

function basename(value) {
  const normalized = String(value || "").trim();
  if (!normalized) {
    return "";
  }
  return normalized.split(/[\\/]/).filter(Boolean).pop() || normalized;
}

function manifestVersion(manifest) {
  if (!manifest || typeof manifest !== "object") {
    return "";
  }
  const raw = manifest.version;
  if (raw === null || raw === undefined) {
    return "";
  }
  return String(raw).trim();
}

function fileNameVersion(entry) {
  const name = basename(entry?.file || entry?.name);
  if (!name) {
    return "";
  }
  // A vNN token bounded by the start or a non-alphanumeric character, so a "v"
  // embedded in a word (revA, valve) is never treated as a version.
  const match = name.match(/(?:^|[^a-z0-9])v(\d+)(?:[^a-z0-9]|$)/i);
  if (!match) {
    return "";
  }
  return `v${parseInt(match[1], 10)}`;
}

export function resolvePartVersion({ entry, manifest } = {}) {
  return manifestVersion(manifest) || fileNameVersion(entry) || null;
}
