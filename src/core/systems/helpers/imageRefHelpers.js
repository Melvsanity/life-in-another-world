export function resolveDisplayImage(imageField, cgField, cgManifest) {
  if (cgField) {
    const cg = cgManifest?.find((c) => c.id === cgField);
    if (cg?.path) return cg.path;
  }
  return imageField ?? null;
}
