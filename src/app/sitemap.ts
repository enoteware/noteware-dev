import type { MetadataRoute } from "next";
import { SITE_URL } from "./site";

const paths = ["/", "/associations", "/business-owners", "/privacy", "/terms", "/accessibility"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: new URL(path, SITE_URL).toString() }));
}
