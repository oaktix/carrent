import type { MetadataRoute } from "next";
import { VEHICLES } from "@/lib/vehicles";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const now = new Date();

  const staticRoutes = [
    "",
    "/browse",
    "/how-it-works",
    "/for-owners",
    "/managed-fleet",
    "/faqs",
    "/contact",
    "/sign-in",
    "/register",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : route === "/browse" ? 0.9 : 0.7,
  }));

  const vehicleRoutes = VEHICLES.map((v) => ({
    url: `${baseUrl}/vehicle/${v.id}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...vehicleRoutes];
}
