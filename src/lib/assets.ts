export function getPublicAssetPath(path: string) {
  return path.startsWith("/") ? path : `/${path}`;
}
