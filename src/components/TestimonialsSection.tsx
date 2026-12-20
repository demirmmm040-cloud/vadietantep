import { ArrowUpRight } from 'lucide-react';
import { RESTAURANT, TESTIMONIALS } from '../data/restaurant';

export function TestimonialsSection() {
  return (
    <section
      id="misafir-notlari"
      className="bg-[#FFFFFF] py-20 sm:py-28 text-[#0A0A0A]"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between border-b border-neutral-200 pb-8">
          <div>
            <p className="inline-block border-b-2 border-[#F5C400] pb-1 text-[12px] font-bold tracking-[0.16em] uppercase text-[#0A0A0A]">
              Misafir Deneyimleri
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,3.6vw,3.3rem)] font-medium leading-[1.08] text-[#0A0A0A]">
              Soframızdan Yansımalar
            </h2>
          </div>

          <a
            href={RESTAURANT.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#0A0A0A] border-b-2 border-[#F5C400] pb-0.5 transition-colors hover:text-[#525252] whitespace-nowrap shrink-0"
          >
            Instagram’da Takip Et
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((entry) => {
            const hasRealQuote = Boolean(entry.quote && entry.author);

            if (hasRealQuote) {
              return (
                <article
                  key={entry.id}
                  className="flex flex-col justify-between border border-neutral-200 border-t-2 border-t-[#F5C400] bg-[#F8F8F8] p-7 sm:p-8"
                >
                  <blockquote className="font-serif text-[21px] italic leading-[1.5] text-[#0A0A0A]">
                    “{entry.quote}”
                  </blockquote>
                  <footer className="mt-6 border-t border-neutral-200 pt-4 text-[13px]">
                    <p className="font-semibold text-[#0A0A0A]">{entry.author}</p>
                    {(entry.source || entry.date) && (
                      <p className="mt-0.5 text-[12px] text-[#666666]">
                        {[entry.source, entry.date].filter(Boolean).join(' · ')}
                      </p>
                    )}
                  </footer>
                </article>
              );
            }

            return (
              <article
                key={entry.id}
                className="flex flex-col justify-between border border-neutral-200 border-t-2 border-t-[#F5C400] bg-[#F8F8F8] p-7 sm:p-8"
              >
                <div>
                  <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#0A0A0A]">
                    {entry.placeholderLabel}
                  </p>
                  <p className="mt-4 font-serif text-[21px] italic leading-[1.5] text-[#333333]">
                    “Gerçek misafir yorumları eklendiğinde bu alanda sergilenecektir.”
                  </p>
                </div>
                <p className="mt-6 border-t border-neutral-200 pt-4 text-[12px] leading-relaxed text-[#666666]">
                  {entry.placeholderNote}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
