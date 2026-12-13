import type { MetadataRoute } from "next";

// Generated once at build time (required by the static export).
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Marami Infotech — Realex-ERP",
    short_name: "Marami",
    description: "Real estate ERP for plot sales, associates, accounts and mobile apps.",
    start_url: "/",
    display: "standalone",
    background_color: "#031318",
    theme_color: "#031318",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
