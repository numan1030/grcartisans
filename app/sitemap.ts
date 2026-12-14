import type { MetadataRoute } from "next";
import { menuServices, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/services", ...menuServices.map((service) => `/services/${service.slug}`), "/portfolio", "/faq", "/about", "/contact"];
  return paths.map((path) => ({
    url: path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`,
  }));
}
