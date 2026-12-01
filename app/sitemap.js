const siteRoot = "https://technology-craft.com";

const publicRoutes = [
  "/",
  "/about",
  "/contact",
  "/projects",
  "/services",
  "/services/service-info/desktop-apps",
  "/services/service-info/graphic-designs",
  "/services/service-info/it",
  "/services/service-info/marketing",
  "/services/service-info/mobile-dev",
  "/services/service-info/seo",
  "/services/service-info/web-designs",
  "/services/service-info/web-dev",
];

export default function sitemap() {
  return publicRoutes.map((route) => ({
    url: `${siteRoot}${route}`,
  }));
}
