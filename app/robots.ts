import type { MetadataRoute } from "next";
import { profileMeta } from "@/lib/profile-data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "Applebot",
          "Applebot-Extended",
          "OAI-SearchBot",
          "GPTBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Claude-Web",
          "Google-Extended",
          "Yandex",
        ],
        allow: "/",
      },
    ],
    sitemap: `${profileMeta.domain}/sitemap.xml`,
    host: profileMeta.domain,
  };
}
