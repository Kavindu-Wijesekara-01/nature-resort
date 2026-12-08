import type { MetadataRoute } from "next";
import { rooms, site } from "@/data/site";

const pages: [string, number][] = [
  ["", 1],
  ["/rooms", 0.9],
  ["/book", 0.9],
  ["/experiences", 0.8],
  ["/contact", 0.8],
  ["/gallery", 0.7],
  ["/about", 0.7],
  ["/privacy", 0.2],
  ["/terms", 0.2],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map(([path, priority]) => ({ url: `${site.url}${path}`, priority })),
    ...rooms.map((room) => ({ url: `${site.url}/rooms/${room.slug}`, priority: 0.8 })),
  ];
}
