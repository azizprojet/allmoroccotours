import { ArrowUpRight, Star } from "lucide-react";
import type { Locale } from "@/lib/wordpress/blogs";
import Image from "next/image";

interface ReviewRatingsSummaryProps {
  locale: Locale;
}

const GOOGLE_URL ="https://www.google.com/maps/place/All+Morocco+Tours/@31.4320767,-4.2428,17z/data=!4m14!1m7!3m6!1s0xd977b56c11cc307:0xf984a2db5024baa!2sAll+Morocco+Tours!8m2!3d31.4320767!4d-4.2402251!16s%2Fg%2F11h0bxw73t!3m5!1s0xd977b56c11cc307:0xf984a2db5024baa!8m2!3d31.4320767!4d-4.2402251!16s%2Fg%2F11h0bxw73t";

const TRIPADVISOR_URL ="https://www.tripadvisor.com/Attraction_Review-g293733-d8653695-Reviews-All_Morocco_Tours-Fez_Fez_Meknes.html";

const reviews = [
  {
    name: "Google Reviews",
    rating: 5.0,
    count: 23,
    url: GOOGLE_URL,
    logo: "/google.png",
  },
  {
    name: "Tripadvisor",
    rating: 5.0,
    count: 98,
    url: TRIPADVISOR_URL,
    logo: "/tripadvisor.png",
  },
] as const;


function RatingStars({ rating }: { rating: number }) {
  return (
    <div
      className="flex items-center gap-1"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          size={18}
          fill={index < Math.round(rating) ? "currentColor" : "none"}
          strokeWidth={1.5}
          className={
            index < Math.round(rating) ? "text-amber-500" : "text-gray-300"
          }
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function ReviewRatingsSummary({locale,}: ReviewRatingsSummaryProps) {

  const isSpanish = locale === "es";

  const content = isSpanish
    ? {
        eyebrow: "OPINIONES DE NUESTROS VIAJEROS",
        title: "Sus palabras significan mucho para nosotros.",
        excellent: "EXCELENTE",
        subtitle: "Gracias por compartir sus experiencias.",
        reviews: "opiniones",
        read: "Leer opiniones",
      }
    : {
        eyebrow: "TRAVELER REVIEWS",
        title: "Your kind words mean a lot to us.",
        excellent: "EXCELLENT",
        subtitle: "Thank you for sharing your experiences.",
        reviews: "reviews",
        read: "Read reviews",
      };

  return (
    <div className="mt-10 sm:mt-12 cursor-pointer">
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="grid lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* OVERALL RATING */}
          <div className="flex flex-col items-center justify-center border-b border-border bg-surface-soft px-6 py-9 text-center lg:border-b-0 lg:border-r">
            <span className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
              {content.eyebrow}
            </span>

            <div className="mt-4 font-body text-5xl font-bold tracking-tight text-heading">
              5.0
            </div>

            <div className="mt-3">
              <RatingStars rating={5} />
            </div>

            <p className="mt-4 font-body text-sm font-bold tracking-wide text-heading">
              {content.excellent}
            </p>

            <p className="mt-2 max-w-[210px] font-body text-xs leading-6 text-text-secondary">
              {content.subtitle}
            </p>
          </div>

         
{/* REVIEW PLATFORMS */}
<div className="px-5 py-8 sm:px-8 lg:px-10">
  <h3 className="mb-7 font-heading text-2xl font-semibold leading-tight text-heading sm:text-3xl">
    {content.title}
  </h3>

  <div className="grid gap-6 sm:grid-cols-2 sm:gap-0">
    {reviews.map((platform, index) => (
      <div
        key={platform.name}
        className={`flex flex-col ${
          index === 1
            ? "border-t border-border pt-6 sm:border-t-0 sm:border-l sm:pl-8 sm:pt-0"
            : "sm:pr-8"
        }`}
      >
                {/* PLATFORM LOGO + NAME */}
                <div className="flex items-center gap-4">
                <div className="flex h-14 w-16 shrink-0 items-center justify-center">
                    <Image
                    src={platform.logo}
                    alt={`${platform.name} logo`}
                    width={48}
                    height={48}
                    sizes="48px"
                    className="h-full w-full object-contain"
                    />
                </div>

                <div>
                    <p className="font-body text-base font-bold text-heading">
                    {platform.name}
                    </p>

                    <p className="mt-1 font-body text-sm text-text-muted">
                    {platform.count} {content.reviews}
                    </p>
                </div>
                </div>

                {/* RATING */}
                <div className="mt-5 flex items-center gap-3">
                <span className="font-body text-3xl font-bold tracking-tight text-heading">
                    {platform.rating.toFixed(1)}
                </span>

                <RatingStars rating={platform.rating} />
                </div>

                {/* LINK */}
                <a
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 inline-flex w-fit items-center gap-2 font-body text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
                >
                {content.read}

                <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
                </a>
            </div>
            ))}
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}
