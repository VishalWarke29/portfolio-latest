export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const STATIC_ASSET_PATTERN = /\/[^/?]+\.[a-z0-9]+$/i;

export function isStaticAssetPath(path: string) {
  return path.startsWith("/") && STATIC_ASSET_PATTERN.test(path);
}

export function withBasePath(path: string) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  if (
    !path ||
    !basePath ||
    path.startsWith("mailto:") ||
    path.startsWith("#") ||
    /^(?:[a-z]+:)?\/\//i.test(path)
  ) {
    return path;
  }

  return path.startsWith("/") ? `${basePath}${path}` : path;
}
