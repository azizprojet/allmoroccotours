import React from 'react'
import { getAlternateSlugs, getBlogCards, getBlogDetail, type Locale } from "../../../../lib/wordpress/blogs";
import { notFound } from "next/navigation";
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import ContactForm from '@/components/sections/Contact/ContactForms';
import type { Metadata } from "next";
import { RegisterAlternateSlugs } from '@/components/RegisterAlternateSlug';
import { buildBlogJsonLd } from "@/seo/seoBlog";
import BlogContactCTA from "@/components/sections/blog/BlogContactCTA";
import TripadvisorReviews from '@/components/ui/TripadvisorReviews';

export const dynamicParams = true;

const SITE_URL = "https://allmoroccotours.com";
const SITE_NAME = "All Morocco Tours";

interface BlogPageProps {
  params: Promise<{
    locale: Locale;
    slug: string;
  }>;
}

export async function generateMetadata({params,}: BlogPageProps): Promise<Metadata> {

  const { locale, slug } = await params;

  if ((locale !== "en" && locale !== "es") || !slug) {
    notFound();
  }

 const [blog, alternateSlugs] = await Promise.all([
   getBlogDetail(locale, slug),
   getAlternateSlugs(locale, slug),
 ]);

 if (!blog) {
   notFound();
 }

  const isSpanish = locale === "es";

  const canonical = isSpanish ? `${SITE_URL}/es/blog/${encodeURIComponent(slug)}` : `${SITE_URL}/blog/${encodeURIComponent(slug)}`;

  const title = blog.seoTitle || blog.title;

  const description = blog.seoDescription || blog.description || (isSpanish ? "Descubre consejos y guías de viaje por Marruecos con All Morocco Tours.": "Discover local Morocco travel tips and guides with All Morocco Tours.");

  const keywords = blog.keywords ? blog.keywords.split(",").map((keyword) => keyword.trim()).filter(Boolean) : [];

  const image = blog.coverImage || `${SITE_URL}/images/desertt.jpeg`;

  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: title },
    description,
    keywords,
    alternates: {
      canonical,
      ...(alternateSlugs && {
        languages: {
          en: `${SITE_URL}/blog/${encodeURIComponent(alternateSlugs.en)}`,
          es: `${SITE_URL}/es/blog/${encodeURIComponent(alternateSlugs.es)}`,
          "x-default": `${SITE_URL}/blog/${encodeURIComponent(alternateSlugs.en)}`,
        },
      }),
    },

    openGraph: {
      type: "article",
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: isSpanish ? "es_ES" : "en_US",
      images: [
        {
          url: image,
          alt: blog.altImage || blog.title,
        },
      ],
      publishedTime: blog.date,
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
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



async function page({ params }: BlogPageProps) {

  const { locale, slug } = await params;

  if (locale !== "en" && locale !== "es") {
    notFound();
  }


  const [recentBlogs, blogdetails, alternateSlugs] = await Promise.all([
    getBlogCards(locale, 1, 4),
    getBlogDetail(locale, slug),
    getAlternateSlugs(locale,slug)
  ]);

  if (!blogdetails) {
    notFound();
  }

  const jsonLd = buildBlogJsonLd({blog: blogdetails,locale,});


  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <RegisterAlternateSlugs slugs={alternateSlugs} />
      <section className="relative w-full bg-background">
        <section className="relative w-full overflow-hidden py-20 lg:py-22">
          {blogdetails.coverImage && (
            <Image
              src={blogdetails.coverImage}
              alt={blogdetails.altImage || blogdetails.title}
              fill
              priority
              quality={90}
              sizes="100vw"
              className="object-cover object-center"
            />
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/20 to-black/10"
          />

          <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 text-left text-white">
            <div className="max-w-3xl">
              <Link
                href={{ pathname: "/blog" }}
                className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-200 hover:text-white transition-colors"
              >
                <span aria-hidden="true">←</span>
                blogs
              </Link>

              <div className="mb-4">
                <span className="inline-block rounded-full bg-primary backdrop-blur-md px-3.5 py-2 text-[11px] font-bold uppercase tracking-widest text-slate-100 border border-white/15">
                  All morocco tours
                </span>
              </div>

              <h1 className="font-serif text-3xl font-medium sm:text-4xl lg:text-5xl leading-tight sm:leading-tight lg:leading-snug text-white drop-shadow-md mb-4">
                {blogdetails.title}
              </h1>

              {blogdetails.description && (
                <p className="max-w-2xl text-sm sm:text-xl text-shadow-text-secondary font-normal leading-relaxed mb-6 drop-shadow-sm">
                  {blogdetails.description}
                </p>
              )}
            </div>
          </div>
        </section>

        <section className="bg-background py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* ARTICLE */}
              <article className="min-w-0 lg:col-span-8">
                <div
                  className="blog-content"
                  dangerouslySetInnerHTML={{
                    __html: blogdetails?.content,
                  }}
                />
              </article>

              {/* SIDEBAR */}
              <aside
                aria-label="Plan your Morocco journey"
                className="lg:col-span-4 lg:self-start lg:sticky lg:top-24 lg:h-fit"
              >
                <div className="space-y-8">
                  <ContactForm />
                  <div className="mt-10">
                    {/* Header */}
                    <div className="flex items-end justify-between gap-4 pb-4">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                          Travel Journal
                        </span>

                        <h3 className="mt-1 font-heading text-2xl font-semibold leading-tight text-heading">
                          More Blogs
                        </h3>
                      </div>

                      <Link
                        href={{ pathname: "/blog" }}
                        className="group inline-flex items-center gap-1.5 pb-1 text-xs font-semibold text-text-muted transition-colors hover:text-primary"
                      >
                        View all
                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                          →
                        </span>
                      </Link>
                    </div>

                    {/* Blog list */}
                    <div className="divide-y divide-border">
                      {recentBlogs.cards.map((item) => (
                        <Link
                          key={item.id || item.slug}
                          href={{
                            pathname: "/blog/[slug]",
                            params: {
                              slug: item.slug,
                            },
                          }}
                          className="group flex gap-4 py-5 first:pt-5"
                        >
                          {/* Image */}
                          <div className="relative h-[92px] w-[112px] shrink-0 overflow-hidden rounded-lg bg-muted">
                            <Image
                              src={item.coverImage}
                              alt={item.altImage || item.title}
                              fill
                              sizes="112px"
                              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                            />

                            <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/5" />
                          </div>

                          <div className="min-w-0 flex flex-1 flex-col justify-center">
                            <h4 className="line-clamp-2 font-heading text-xl font-semibold leading-[1.25] text-heading transition-colors duration-200 group-hover:text-primary">
                              {item.title}
                            </h4>

                            <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-text-muted transition-colors group-hover:text-heading">
                              Read article
                              <span className="transition-transform duration-300 group-hover:translate-x-1">
                                →
                              </span>
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </section>
      <TripadvisorReviews locale={locale} />
      <BlogContactCTA locale={locale} blogTitle={blogdetails.title} />
    </>
  );
}

export default page


