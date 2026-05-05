import { Metadata } from "next";
import { locales } from "@/i18n/config";

interface MetadataProps {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  locale?: string;
  noIndex?: boolean;
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://tabibi.app";

export function buildMetadata({
  title = "Tabibi · Find and book trusted doctors",
  description = "Tabibi is the easiest way to find and book appointments with the best doctors in your area.",
  path = "/",
  image,
  locale = "en",
  noIndex = false,
}: MetadataProps = {}): Metadata {
  // Validate description length
  if (description.length > 160) {
    throw new RangeError("Description must be under 160 characters for optimal SEO.");
  }

  const url = `${SITE_URL}${path}`;
  const ogImageUrl = image || `${SITE_URL}/api/og?title=${encodeURIComponent(title)}&locale=${locale}`;

  // Build alternates
  const languageAlternates = locales.reduce((acc, l) => {
    acc[l] = `${SITE_URL}/${l}${path === "/" ? "" : path}`;
    return acc;
  }, {} as Record<string, string>);

  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: `${SITE_URL}/${locale}${path === "/" ? "" : path}`,
      languages: languageAlternates,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Tabibi",
      locale: locale === "ar" ? "ar_SA" : "en_US",
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
      creator: "@tabibi",
    },
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}
