import { MetadataRoute } from "next";
import { servicesData } from "@/data/servicesData";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mailwright.online/sites/trustline";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/services",
    "/industries",
    "/approach",
    "/work",
    "/insights",
    "/insights/pitches-are-not-coverage",
    "/insights/the-record-stays",
    "/about",
    "/faqs",
    "/contact",
    "/privacy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceRoutes = servicesData.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...routes, ...serviceRoutes];
}
