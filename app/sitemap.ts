import type { MetadataRoute } from "next";
import { portfolioProjects, featureProject, profileMeta, seoData } from "@/lib/profile-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = profileMeta.domain;
  const lastModified = new Date(seoData.lastUpdated);

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${baseUrl}/emre-pp.jpg`,
        `${baseUrl}${featureProject.bgImage}`,
        ...portfolioProjects.map((project) => `${baseUrl}${project.bgImage}`),
      ],
      videos: [
        {
          title: `${profileMeta.name} — Motor Sporları Yayıncılığı`,
          thumbnail_loc: `${baseUrl}/baltaogluredbull.jpg`,
          description: profileMeta.description,
          content_loc: `${baseUrl}/Baltaoglouvideolitehandbrak.mp4`,
        },
      ],
    },
    {
      url: `${baseUrl}/gizlilik-politikasi`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/cerez-politikasi`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/kullanim-kosullari`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];
}
