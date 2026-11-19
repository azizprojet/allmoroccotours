import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import type { BlogCard as BlogCardType, Locale } from "@/lib/wordpress/blogs";
import { Link } from "@/i18n/routing";

interface BlogCardProps {
  blog: BlogCardType;
  locale: Locale;
}

export default function BlogCard({ blog, locale }: BlogCardProps) {

  const isSpanish = locale === "es";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[4px] border border-border bg-card transition-all duration-500 hover:border-border hover:shadow-[0_16px_45px_-22px_rgba(39,35,31,0.16)]">
      <Link
        href={{
          pathname: "/blog/[slug]",
          params: {
            slug: blog.slug,
          },
        }}
        aria-label={blog.title}
        className="relative block aspect-[16/10] overflow-hidden bg-muted"
      >
        {blog.coverImage ? (
          <Image
            src={blog.coverImage}
            alt={blog.altImage || blog.title}
            fill
            quality={80}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          />
        ) : (
          <div className="absolute inset-0 bg-surface-warm" />
        )}

        <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/95 text-heading shadow-sm transition-all duration-300 group-hover:bg-primary group-hover:text-white">
          <ArrowUpRight
            size={16}
            strokeWidth={1.8}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </Link>

      <div className="flex flex-1 flex-col px-6 pb-4 pt-4 sm:px-7">
        {/* Eyebrow */}
        <div className="mb-3 flex items-center gap-2">
          <span className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-gold-soft">
            {isSpanish ? "GUÍAS DE VIAJE" : "MOROCCO TRAVEL GUIDE"}
          </span>
        </div>

        <h3 className="font-heading text-[27px] font-semibold leading-[1.15] tracking-tight text-heading transition-colors duration-300 group-hover:text-primary sm:text-[30px]">
          <Link
            href={{
              pathname: "/blog/[slug]",
              params: {
                slug: blog.slug,
              },
            }}
            className="line-clamp-2"
          >
            {blog.title}
          </Link>
        </h3>

        {/* Description */}
        <p className="mt-3 line-clamp-3 font-body text-sm leading-7 text-text-secondary">
          {blog.description}
        </p>

        <div className="mt-auto pt-4">
          <Link
            href={{
              pathname: "/blog/[slug]",
              params: {
                slug: blog.slug,
              },
            }}
            className="inline-flex items-center gap-2 font-body text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
          >
            {isSpanish ? "Descubrir más" : "Explore the Story"}

            <ArrowRight
              size={17}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
