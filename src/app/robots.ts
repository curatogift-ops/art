import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data/mock";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/checkout", "/cart", "/account/", "/order/"],
    },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
