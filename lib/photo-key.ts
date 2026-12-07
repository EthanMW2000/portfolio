/** Only generated gallery images may be read by the admin metadata endpoint. */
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
