/** Public secret path segment for the admin UI (no leading/trailing slash). */
export function getAdminBasePath() {
  const raw = (
    process.env.NEXT_PUBLIC_ADMIN_BASE_PATH ??
    process.env.ADMIN_BASE_PATH ??
    ""
  ).trim();
  const base = raw.replace(/^\/+|\/+$/g, "");
  if (!base) {
    throw new Error(
      "NEXT_PUBLIC_ADMIN_BASE_PATH (or ADMIN_BASE_PATH) is not set",
    );
  }
  return base;
}

/** Build a public admin URL, e.g. adminPath('/products') → /gestion-xxx/products */
export function adminPath(subpath = "") {
  const base = getAdminBasePath();
  const clean = subpath.replace(/^\/+/, "");
  return clean ? `/${base}/${clean}` : `/${base}`;
}

export function isAdminPublicPath(pathname: string) {
  try {
    const base = getAdminBasePath();
    return pathname === `/${base}` || pathname.startsWith(`/${base}/`);
  } catch {
    return false;
  }
}
