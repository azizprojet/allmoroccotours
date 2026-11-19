import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { getBlogCards, type Locale } from "@/lib/wordpress/blogs";
import BlogCard from "@/components/sections/blog/BlogCard";
import type { Metadata } from "next";

const SITE_URL = "https://allmoroccotours.com";
const SITE_NAME = "All Morocco Tours";



export function generateStaticParams():{locale:Locale}[]{
  return [
    {locale:"en"},
    {locale:"es"}
  ]
}



export async function generateMetadata({params,}: BlogPageProps): Promise<Metadata> {

  const { locale } = await params;

  if (locale !== "en" && locale !== "es") {
    notFound();
  }

  const isSpanish = locale === "es";

  const canonical = isSpanish ? `${SITE_URL}/es/blog` : `${SITE_URL}/blog`;

  const title = isSpanish ? "Blog de Viajes por Marruecos | Guías y Consejos" : "Morocco Travel Blog | Local Guides & Travel Tips";

  const description = isSpanish ? "Explora nuestro blog de viajes por Marruecos. Descubre guías de Marrakech, Fez, el Sáhara y consejos locales para planificar tu próxima aventura." : "Explore our Morocco travel blog with local guides, practical tips, and inspiration for Marrakech, Fes, the Sahara Desert, and beyond.";

  const keywords = isSpanish
    ? [
        "blog de viajes Marruecos",
        "guía de viaje Marruecos",
        "consejos para viajar a Marruecos",
        "qué ver en Marruecos",
        "lugares que visitar en Marruecos",
        "Marrakech",
        "desierto del Sáhara",
        "turismo en Marruecos",
      ]
    : [
        "Morocco travel blog",
        "Morocco travel guide",
        "Morocco travel tips",
        "places to visit in Morocco",
        "things to do in Morocco",
        "Marrakech travel guide",
        "Sahara Desert travel",
        "Morocco travel inspiration",
      ];

  const ogImage = `${SITE_URL}/images/desertt.jpeg`;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords,
    applicationName: SITE_NAME,
    alternates: {
      canonical,
      languages: {
        en: `${SITE_URL}/blog`,
        es: `${SITE_URL}/es/blog`,
        "x-default": `${SITE_URL}/blog`,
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
          alt: isSpanish
            ? "Descubre Marruecos con All Morocco Tours"
            : "Discover Morocco with All Morocco Tours",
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



interface BlogPageProps {
  params: Promise<{
    locale: Locale;
  }>;
}



export default async function BlogPage({ params }: BlogPageProps) {

  const { locale } = await params;

  if(!["es","en"].includes(locale)){
     notFound();
  }

  const isSpanish = locale === "es";

  const blogs = await getBlogCards(locale, 1, 6);

  if (!blogs || blogs.cards.length === 0) {
    notFound();
  }

  return (
    <section className="bg-background">
      <section className="relative isolate flex min-h-[520px] items-center overflow-hidden sm:min-h-[480px] lg:min-h-[500px]">
        <Image
          src="/images/desertt.jpeg"
          alt="Golden Sahara desert dunes at sunset in Morocco"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/15 to-black/0" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="max-w-[800px]">
            <div className="mb-7 flex items-center">
              <span className="font-body text-xs font-bold uppercase tracking-[0.22em] text-white sm:text-sm">
                {isSpanish
                  ? "HISTORIAS, CONSEJOS Y LUGARES POR DESCUBRIR"
                  : "LOCAL STORIES, TRAVEL TIPS & HIDDEN GEMS"}
              </span>
            </div>

            <h1 className="max-w-[820px] font-heading text-[46px] font-semibold leading-[1.06] tracking-tight text-white">
              {isSpanish
                ? "Conoce Marruecos Antes de Vivirlo"
                : "Get to Know Morocco Before You Go"}
            </h1>

            <p className="mt-7 max-w-[640px] font-body text-base leading-8 text-white/90 sm:text-lg sm:leading-9">
              {isSpanish
                ? "¿Planeando un viaje a Marruecos? Estás en el lugar adecuado. Compartimos consejos locales, lugares que merece la pena visitar y experiencias auténticas para ayudarte a preparar tu aventura."
                : "Planning a trip to Morocco? You're in the right place. From places worth visiting to practical tips and local favorites, our stories will help you explore with confidence and make the most of every moment."}
            </p>
          </div>
        </div>
      </section>

      <section id="latest-stories" className="scroll-mt-20 py-10 sm:py-12 lg:py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          {blogs.cards.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
                {blogs.cards.map((blog) => (
                  <BlogCard key={blog.id} blog={blog} locale={locale} />
                ))}
              </div>

              {blogs.hasMore && (
                <div className="mt-10 flex justify-center sm:mt-12">
                  <Link
                    href={`/${locale}/blog/page/2`}
                    className="inline-flex items-center gap-3 rounded-lg bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-colors duration-300 hover:bg-primary-hover"
                  >
                    {isSpanish ? "Ver más artículos" : "View More Articles"}
                    <ArrowRight size={17} />
                  </Link>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-xl border border-border bg-card px-5 py-12 text-center sm:py-16">
              <h3 className="font-heading text-3xl text-heading">
                {isSpanish
                  ? "Próximamente nuevos artículos"
                  : "More Stories Coming Soon"}
              </h3>

              <p className="mt-3 text-sm text-text-secondary">
                {isSpanish
                  ? "Estamos preparando nuevas guías para ti."
                  : "We're preparing more travel inspiration for you."}
              </p>
            </div>
          )}
        </div>
      </section>
    </section>
  );
}
