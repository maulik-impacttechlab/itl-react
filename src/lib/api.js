const WP_BASE = "https://deek58.sg-host.com/wp-json";

export async function getHeaderData() {
  const res = await fetch(`${WP_BASE}/acf/v3/options/options`, {
    next: { revalidate: 60 } // cache for 60 seconds
  });

  if (!res.ok) {
    throw new Error("Failed to fetch header data");
  }

  return res.json();
}

export async function getFooterData() {
  const res = await fetch(`${WP_BASE}/acf/v3/options/options`, {
    next: { revalidate: 60 } // cache for 60 seconds
  });

  if (!res.ok) {
    throw new Error("Failed to fetch footer data");
  }

  return res.json();
}

export async function getMenuById(menuId) {
  const res = await fetch(
    `${WP_BASE}/menus/v1/menus/${menuId}`,
    { next: { revalidate: 60 } }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch menu");
  }

  return res.json();
}

export async function getPageById(pageId) {
  const res = await fetch(
    `https://deek58.sg-host.com/wp-json/wp/v2/pages/${pageId}`,
    { next: { revalidate: 60 } }
  );

  if (!res.ok) return null;
  return res.json();
}

export async function getPageBySlug(slug) {
    console.log("Fetching page for slug:", slug);
  const res = await fetch(
    `${WP_BASE}/wp/v2/pages?slug=${slug}`,
    { next: { revalidate: 60 } }
  );

  if (!res.ok) return null;

  const pages = await res.json();
  return pages.length ? pages[0] : null;
}