const WP_DOMAIN = "https://deek58.sg-host.com"; // change in prod

export function wpUrlToNextPath(url) {
  if (!url) return "/";

  // External links (keep as-is)
  if (!url.startsWith(WP_DOMAIN)) {
    return url;
  }

  // Remove WP domain
  let path = url.replace(WP_DOMAIN, "");

  // Remove trailing slash (optional but recommended)
  if (path !== "/" && path.endsWith("/")) {
    path = path.slice(0, -1);
  }

  return path || "/";
}
