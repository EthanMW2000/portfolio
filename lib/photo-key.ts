/** Only generated gallery images may be read by the metadata endpoints. */
export function isPhotographyWebKey(
  key: string,
  configuredPrefix: string | undefined,
): boolean {
  if (!configuredPrefix || !key || key.length > 1024) return false;
  const prefix = configuredPrefix.endsWith("/")
    ? configuredPrefix
    : `${configuredPrefix}/`;
  if (!key.startsWith(prefix) || /[\\%?#\u0000-\u001f\u007f]/.test(key))
    return false;
  const segments = key.slice(prefix.length).split("/");
  return (
    segments.length >= 2 &&
    segments.every((part) => part !== "" && part !== "." && part !== "..") &&
    /\.(webp|jpe?g|png|avif|tiff?)$/i.test(key)
  );
}

export function webKeyForThumbnail(
  key: string,
  thumbnailPrefix: string | undefined,
  webPrefix: string | undefined,
): string | null {
  if (!thumbnailPrefix || !webPrefix) return null;
  const source = thumbnailPrefix.endsWith("/")
    ? thumbnailPrefix
    : `${thumbnailPrefix}/`;
  const target = webPrefix.endsWith("/") ? webPrefix : `${webPrefix}/`;
  if (!key.startsWith(source)) return null;
  const webKey = `${target}${key.slice(source.length)}`;
  return isPhotographyWebKey(webKey, target) ? webKey : null;
}
