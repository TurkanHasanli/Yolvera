// The site can be served from a sub-path (GitHub Pages: /Yolvera/). Vite's base is the
// single source; everything that builds an absolute or root-relative URL goes through here.
export const basePath = import.meta.env.BASE_URL.replace(/\/+$/, "");

// Buttons that need Lovable hosting (Google and Lovable sign-in) are hidden on static hosting.
export const isStaticHosting = import.meta.env["VITE_STATIC_HOSTING"] === "true";

export function sitePath(path = "/") {
  return `${basePath}${path}`;
}

export function siteUrl(path = "/") {
  return `${window.location.origin}${sitePath(path)}`;
}
