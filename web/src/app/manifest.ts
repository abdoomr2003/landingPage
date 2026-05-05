import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tabibi",
    short_name: "Tabibi",
    description: "Find and book trusted doctors",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#3B82F6",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
