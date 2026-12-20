
import type { MetadataRoute } from "next";

// Official production domain
const siteUrl = "https://manusdei.com.ng";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/"],
    },

    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
