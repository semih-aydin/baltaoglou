import type { MetadataRoute } from "next";
import { profileMeta } from "@/lib/profile-data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: profileMeta.name,
    short_name: profileMeta.brandMark,
    description: profileMeta.description,
    start_url: "/",
    display: "standalone",
    background_color: "#050505",
    theme_color: "#050505",
    lang: "tr",
    icons: [
      {
        src: "/icon.png",
        sizes: "64x64",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
