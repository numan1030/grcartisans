import type { Metadata } from "next";
import { siteUrl, studio } from "./site";

export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
  image: string;
  alt: string;
}): Metadata {
  const url = opts.path === "/" ? `${siteUrl}/` : `${siteUrl}${opts.path}`;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: studio.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: opts.image, alt: opts.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [{ url: opts.image, alt: opts.alt }],
    },
  };
}
