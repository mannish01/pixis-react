const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

export function internalPath(path: string) {
  if (!path.startsWith("/")) return path;
  return `${base}${path}`;
}