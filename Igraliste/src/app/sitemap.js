import blogData from "../data/blogData.jsx";
import specialEvents from "../data/specialEventsData.js";

export default function sitemap() {
  const baseUrl = "https://igralistens.rs";

  const staticRoutes = [
    "",
    "/rodjendaonica",
    "/radionice",
    "/cenovnik",
    "/galerija",
    "/nasi-specijalni-dogadjaji",
    "/blog",
    "/kontakt",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  const eventRoutes = specialEvents.map((album) => ({
    url: `${baseUrl}/nasi-specijalni-dogadjaji/${album.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const blogRoutes = blogData.map((blog) => ({
    url: `${baseUrl}/blog/${blog.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...eventRoutes, ...blogRoutes];
}
