import type { Metadata } from "next";

export const SITE_URL = "https://www.noteware.dev";
export const SITE_NAME = "noteware.dev";
export const LEGAL_NAME = "Noteware Digital Solutions";
export const CONTACT_EMAIL = "dev@notewaredigital.com";

const shareImage = { url: "/opengraph-image", width: 1200, height: 630, alt: "noteware.dev. AI-native dev studio for businesses and associations." };

/** Next.js replaces nested metadata instead of merging it, so each page gets the full set. */
export function pageMetadata({ path, title, description }: { path: string; title: string; description: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US", url: path, title, description, images: [shareImage] },
    twitter: { card: "summary_large_image", title, description, images: [shareImage] },
  };
}
