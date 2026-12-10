import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/browse", "/vehicle/", "/how-it-works", "/for-owners", "/managed-fleet", "/faqs", "/contact"],
        disallow: ["/driver/", "/owner/", "/operations/", "/admin/", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
