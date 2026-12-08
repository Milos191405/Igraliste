import blogData from "../data/blogData.jsx";
import specialEvents from "../data/specialEventsData.js";
import galleryAlbums from "../data/galleryAlbumsData.js";

export default function sitemap() {
  const baseUrl = "https://igralistens.rs";

  const staticRoutes = [
    "",
    "/rodjendaonica",
    "/radionice",
    "/cenovnik",
    "/galerija",
    "/nasi-specijalni-dogadjaji",
    // "/blog",
    "/kontakt",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  const galleryRoutes = galleryAlbums.map((album) => ({
    url: `${baseUrl}/galerija/${album.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const eventRoutes = specialEvents.map((album) => ({
    url: `${baseUrl}/nasi-specijalni-dogadjaji/${album.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // Blog je privremeno isključen iz sitemap-a dok se ne uključi ponovo
  // const blogRoutes = blogData.map((blog) => ({
  //   url: `${baseUrl}/blog/${blog.slug}`,
  //   lastModified: new Date(),
  //   changeFrequency: "monthly",
  //   priority: 0.6,
  // }));

  return [...staticRoutes, ...galleryRoutes, ...eventRoutes];
}
