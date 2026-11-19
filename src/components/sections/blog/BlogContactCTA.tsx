import { ArrowUpRight, MessageCircle, Check } from "lucide-react";
import { CONTACT } from "@/config/contact";
import type { Locale } from "@/lib/wordpress/blogs";

interface BlogContactCTAProps {
  locale: Locale;
  blogTitle?: string;
}

export default function BlogContactCTA({
  locale,
  blogTitle,
}: BlogContactCTAProps) {
  const isSpanish = locale === "es";

  const content = isSpanish
    ? {
        eyebrow: "¿TIENES ALGUNA PREGUNTA?",
        title: "¿Necesitas ayuda para planear tu viaje?",
        description:
          "¿No sabes qué visitar o qué tour elegir? ¡Pregúntanos! Nuestro equipo local estará encantado de ayudarte, gratis y sin compromiso de reservar.",
        button: "Pregúntanos por WhatsApp",
        reassurance: "Consejos gratis · Sin obligación de reservar",
        message: blogTitle
          ? `¡Hola! He leído su artículo "${blogTitle}" y tengo algunas preguntas sobre mi viaje a Marruecos.`
          : "¡Hola! Tengo algunas preguntas sobre mi viaje a Marruecos.",
      }
    : {
        eyebrow: "HAVE A QUESTION?",
        title: "Need a little help planning your trip?",
        description:
          "Not sure where to go, what to see, or which tour to choose? Just ask us! Our local team is happy to help, completely free and with no pressure to book.",
        button: "Ask us on WhatsApp",
        reassurance: "Free advice · No booking required",
        message: blogTitle
          ? `Hi! I just read your article "${blogTitle}" and have a few questions about my Morocco trip.`
          : "Hi! I have a few questions about planning a trip to Morocco.",
      };

  const whatsappUrl = `${CONTACT.whatsappHref}`;

  return (
    <section
      aria-labelledby="blog-contact-heading"
      className="bg-background pb-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-primary/25 bg-surface-soft px-6 py-9 sm:px-10 sm:py-11 lg:px-12">
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_290px] lg:gap-12">
            {/* LEFT - MESSAGE */}
            <div>
              <p className="font-body text-xs font-bold uppercase tracking-[0.2em] text-primary">
                {content.eyebrow}
              </p>

              <h2
                id="blog-contact-heading"
                className="mt-4 font-heading text-3xl font-semibold leading-tight tracking-tight text-heading sm:text-4xl"
              >
                {content.title}
              </h2>

              <p className="mt-4 max-w-2xl font-body text-base leading-8 text-text-secondary">
                {content.description}
              </p>

              <div className="mt-6 inline-flex items-center gap-2 font-body text-sm font-medium text-heading">
                <Check size={16} className="text-primary" aria-hidden="true" />
                {content.reassurance}
              </div>
            </div>

            {/* RIGHT - ACTION */}
            <div className="lg:border-l lg:border-border lg:pl-10">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-primary px-6 py-4 font-body text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-primary-hover hover:shadow-md"
              >
                <MessageCircle size={19} aria-hidden="true" />

                <span>{content.button}</span>

                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <p className="mt-3 text-center font-body text-xs text-text-muted">
                {isSpanish
                  ? "¡Estaremos encantados de ayudarte!"
                  : "We'd love to hear from you!"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
