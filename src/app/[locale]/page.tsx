import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import Hero from "@/components/sections/Home/Hero";

const SITE_URL = "https://allmoroccotours.com";
const SITE_NAME = "All Morocco Tours";


export function generateStaticParams(): { locale: Locale }[] {
  return routing.locales.map((locale) => ({ locale }));
}


export async function generateMetadata({params,}: {params: Promise<{ locale: Locale }>;}): Promise<Metadata> {

  const { locale } = await params;

  if (locale !== "en" && locale !== "es") {
    notFound();
  }

  const isSpanish = locale === "es";

  const canonical = isSpanish ? `${SITE_URL}/es` : SITE_URL;

  const title = isSpanish ? "Viajes a Marruecos | Tours Privados y Experiencias" : "Morocco Tours | Private Trips & Authentic Experiences";

  const description = isSpanish ? "Descubre Marruecos con tours privados y experiencias auténticas. Explora Marrakech, Fez, el desierto del Sáhara y más con guías locales." : "Explore Morocco with private tours, local guides and authentic experiences. Discover Marrakech, Fes, the Sahara Desert and unforgettable destinations.";

  const ogImage = `${SITE_URL}/images/desertt.jpeg`;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    applicationName: SITE_NAME,
    keywords: isSpanish
      ? [
          "viajes a Marruecos",
          "tours por Marruecos",
          "viajes privados Marruecos",
          "excursiones desde Marrakech",
          "desierto del Sáhara",
          "circuitos por Marruecos",
          "guías locales Marruecos",
        ]
      : [
          "Morocco tours",
          "Morocco private tours",
          "Morocco travel",
          "Morocco desert tours",
          "Marrakech tours",
          "Sahara Desert tours",
          "Morocco travel agency",
          "private Morocco trips",
        ],

    alternates: {
      canonical,
      languages: {
        en: `${SITE_URL}/`,
        es: `${SITE_URL}/es`,
        "x-default": `${SITE_URL}/`,
      },
    },

    openGraph: {
      type: "website",
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: isSpanish ? "es_ES" : "en_US",
      alternateLocale: isSpanish ? ["en_US"] : ["es_ES"],
      images: [
        {
          url: ogImage,
          alt: isSpanish ? "Descubre Marruecos con All Morocco Tours" : "Discover Morocco with All Morocco Tours",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    category: isSpanish ? "Viajes y turismo" : "Travel and Tourism",
  };
}



export default async function Home({ params,}: {params: Promise<{ locale: Locale }>;}) {
  
  const { locale } = await params;

  if (locale !== "en" && locale !== "es") {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <>
      <Hero />
    </>
  );
}
