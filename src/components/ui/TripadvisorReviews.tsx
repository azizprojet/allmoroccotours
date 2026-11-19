import { ArrowUpRight, ExternalLink, Quote, Star } from "lucide-react";

import type { Locale } from "@/lib/wordpress/blogs";
import ReviewRatingsSummary from "./eviewRatingsSummary";

interface TripadvisorReviewsProps {
  locale: Locale;
}

const TRIPADVISOR_URL ="https://www.tripadvisor.com/Attraction_Review-g293733-d8653695-Reviews-All_Morocco_Tours-Fez_Fez_Meknes.html";

const reviews = [
  {
    id: 1,
    name: "Kerem T",
    initials: "KT",
    date: "Sep 2025",
    title: "What a great experience. Affordable and reliable",
    text: "The experience was incredible when we went to the view of the sunset. We took great photos.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mario I",
    initials: "MI",
    date: "Jul 2025",
    title: "I recommend this experience to everyone.",
    text: "He is super friendly and if you need anything he is always willing to help you, he made everything very enjoyable and fun. We will repeat 100%.",
    rating: 5,
  },
  {
    id: 3,
    name: "JaneYCLee",
    initials: "JC",
    date: "Feb 2025",
    title: "Awesome tours with All Morocco Tours!",
    text: "We did Fes, Sahara Desert and Chefchaouen day tours. All of them exceeded our expectations and Aziz and other guides were professional and knowledgeable of the places.",
    rating: 5,
  },
];

export default function TripadvisorReviews({locale,}: TripadvisorReviewsProps) {

  const isSpanish = locale === "es";

  const content = isSpanish
    ? {
        eyebrow: "EXPERIENCIAS DE VIAJEROS",
        title: "Sus viajes, sus palabras.",
        description:
          "Desde atardeceres en el Sáhara hasta momentos inolvidables con nuestros guías. Así recuerdan algunos viajeros su experiencia con nosotros.",
        source: "Opiniones en Tripadvisor",
        readMore: "Ver en Tripadvisor",
        button: "Leer más opiniones en Tripadvisor",
        original: "Opinión original en inglés",
      }
    : {
        eyebrow: "WORDS FROM OUR TRAVELERS",
        title: "Their journeys, their words.",
        description:
          "From Sahara sunsets to the people who made the journey special. Here's what some of our travelers have shared.",
        source: "Reviews on Tripadvisor",
        readMore: "View on Tripadvisor",
        button: "Read more reviews on Tripadvisor",
        original: "From Tripadvisor",
      };

  return (
    <section
      aria-labelledby="tripadvisor-reviews-heading"
      className="bg-background py-8 sm:pb-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADING */}
        <div className="mb-9 flex flex-col justify-between gap-5 md:mb-11 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-body text-xs font-bold uppercase tracking-[0.2em] text-primary">
              {content.eyebrow}
            </p>

            <h2
              id="tripadvisor-reviews-heading"
              className="mt-3 font-heading text-3xl font-semibold leading-tight tracking-tight text-heading sm:text-4xl"
            >
              {content.title}
            </h2>
          </div>

          <a
            href={TRIPADVISOR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-2 self-start font-body text-sm font-semibold text-heading transition-colors hover:text-primary"
          >
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#00AA6C]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#00AA6C]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#00AA6C]" />
            </span>

            {content.source}

            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* REVIEW CARDS */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card p-6 shadow-sm transition-all cursor-pointer duration-300 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-lg sm:p-6"
            >
              {/* RATING + QUOTE */}
              <div className="flex items-start justify-between">
                <div
                  className="flex items-center gap-1.5"
                  role="img"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      size={19}
                      strokeWidth={1.5}
                      fill={index < review.rating ? "#F59E0B" : "none"}
                      className={
                        index < review.rating
                          ? "text-amber-500"
                          : "text-gray-300"
                      }
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <Quote
                  size={28}
                  strokeWidth={1.5}
                  className="text-primary/20"
                  aria-hidden="true"
                />
              </div>

              {/* REVIEW TITLE */}
              <h3 className="mt-6 font-heading text-[25px] font-semibold leading-[1.2] tracking-tight text-heading">
                {review.title}
              </h3>

              {/* ORIGINAL REVIEW EXCERPT */}
              <blockquote className="mt-4 flex-1">
                <p className="font-body text-[14px] leading-[1.85] text-text-secondary sm:text-[15px]">
                  “{review.text}”
                </p>
              </blockquote>

              <div className="pt-5">
                <div className="flex items-center gap-3">
                  <div
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface-soft font-body text-xs font-bold text-heading ring-1 ring-border"
                  >
                    {review.initials}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-body text-sm font-semibold text-heading">
                      {review.name}
                    </p>

                    <p className="mt-0.5 font-body text-xs text-text-muted">
                      {review.date}
                    </p>
                  </div>

                  <a
                    href={TRIPADVISOR_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${content.readMore} - ${review.name}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors border-primary bg-primary text-white"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <ReviewRatingsSummary locale={locale} />
      </div>
    </section>
  );
}
