import type { BlogDetail, Locale } from "@/lib/wordpress/blogs";
import { CONTACT } from "@/config/contact";

interface BlogJsonLdProps {
  blog: BlogDetail;
  locale: Locale;
}

const SITE_URL = CONTACT.siteUrl.replace(/\/$/, "");

export function buildBlogJsonLd({ blog, locale }: BlogJsonLdProps) {
  const isSpanish = locale === "es";
  const language = isSpanish ? "es-ES" : "en-US";

  const prefix = isSpanish ? "/es" : "";

  const canonical = `${SITE_URL}${prefix}/blog/${encodeURIComponent(blog.slug)}`;

  const blogUrl = `${SITE_URL}${prefix}/blog`;

  const description = blog.seoDescription?.trim() || blog.description?.trim() || blog.title;

  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;

  return {
    "@context": "https://schema.org",

    "@graph": [
      // Organization
      {
        "@type": "TravelAgency",
        "@id": organizationId,

        name: CONTACT.siteName,
        url: SITE_URL,

        email: CONTACT.email,
        telephone: CONTACT.phone,

        contactPoint: {
          "@type": "ContactPoint",
          telephone: CONTACT.phone,
          email: CONTACT.email,
          contactType: "customer service",
        },
      },

      // WebPage
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,

        url: canonical,
        name: blog.seoTitle || blog.title,
        description,

        inLanguage: language,

        isPartOf: {
          "@id": websiteId,
        },

        breadcrumb: {
          "@id": `${canonical}#breadcrumb`,
        },

        mainEntity: {
          "@id": `${canonical}#article`,
        },
      },


      // BlogPosting
      {
        "@type": "BlogPosting",
        "@id": `${canonical}#article`,

        headline: blog.title,
        description,
        url: canonical,

        inLanguage: language,

        mainEntityOfPage: {
          "@id": `${canonical}#webpage`,
        },

        ...(blog.coverImage && {
          image: [blog.coverImage],
        }),

        ...(blog.date && {
          datePublished: blog.date.slice(0, 10),
        }),

        publisher: {
          "@id": organizationId,
        },

        isAccessibleForFree: true,
      },

      // BreadcrumbList
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,

        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: isSpanish ? "Inicio" : "Home",
            item: `${SITE_URL}${prefix || "/"}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: blogUrl,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: blog.title,
            item: canonical,
          },
        ],
      },
    ],
  };
}
