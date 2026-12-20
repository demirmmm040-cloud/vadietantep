import { ArrowRight } from 'lucide-react';
import { SIGNATURE_FLAVORS } from '../data/restaurant';
import { EditorialMediaFrame } from './EditorialMediaFrame';

interface SignatureFlavorsProps {
  onOpenMenuPage: () => void;
}

export function SignatureFlavors({ onOpenMenuPage }: SignatureFlavorsProps) {
  const [featured, vertical, third, fourth] = SIGNATURE_FLAVORS;

  return (
    <section id="lezzetler" className="bg-[#FFFFFF] py-20 sm:py-28 text-[#0A0A0A] border-y border-neutral-200">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between border-b border-neutral-300 pb-8">
          <div>
            <p className="inline-block border-b-2 border-[#F5C400] pb-1 text-[12px] font-bold tracking-[0.16em] uppercase text-[#0A0A0A]">
              Mutfak Kimliği
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,3.6vw,3.3rem)] font-medium leading-[1.08] text-[#0A0A0A]">
              Öne Çıkan Lezzetler
            </h2>
          </div>
          <p className="max-w-[40ch] text-[14px] leading-relaxed text-[#525252]">
            Güncel ürün çeşitleri ve servis detayları çevrimiçi menümüzde yer almaktadır.
          </p>
        </div>

        {/* Asimetrik dergi düzeni */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* 01 - Geniş ana kart */}
          <article className="group lg:col-span-7 flex flex-col">
            <EditorialMediaFrame
              media={featured.media}
              aspectClass="aspect-[4/3]"
              className="w-full lg:flex-1"
            />
            <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-neutral-300 pb-3">
              <div className="flex items-baseline gap-3">
                <span className="bg-[#F5C400] px-1.5 py-0.5 text-[11px] font-bold tracking-[0.08em] text-[#0A0A0A] tabular-nums">
                  {featured.index}
                </span>
                <h3 className="font-serif text-[28px] sm:text-[32px] font-medium text-[#0A0A0A]">
                  {featured.name}
                </h3>
              </div>
              <span className="text-[12px] text-[#525252] whitespace-nowrap shrink-0">
                {featured.subtitle}
              </span>
            </div>
            <p className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-[#404040]">
              {featured.description}
            </p>
          </article>

          {/* 02 - Dikey kart */}
          <article className="group lg:col-span-5 flex flex-col">
            <EditorialMediaFrame
              media={vertical.media}
              aspectClass="aspect-[3/4] sm:aspect-[4/5] lg:aspect-auto lg:min-h-[480px]"
              className="w-full lg:flex-1"
            />
            <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-neutral-300 pb-3">
              <div className="flex items-baseline gap-3">
                <span className="bg-[#F5C400] px-1.5 py-0.5 text-[11px] font-bold tracking-[0.08em] text-[#0A0A0A] tabular-nums">
                  {vertical.index}
                </span>
                <h3 className="font-serif text-[28px] sm:text-[32px] font-medium text-[#0A0A0A]">
                  {vertical.name}
                </h3>
              </div>
              <span className="text-[12px] text-[#525252] whitespace-nowrap shrink-0">
                {vertical.subtitle}
              </span>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-[#404040]">
              {vertical.description}
            </p>
          </article>

          {/* 03 & 04 - Dengeli alt ikili */}
          {[third, fourth].map((item) => (
            <article key={item.id} className="group lg:col-span-6 flex flex-col pt-2">
              <EditorialMediaFrame
                media={item.media}
                aspectClass="aspect-[4/3]"
                className="w-full"
              />
              <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-neutral-300 pb-3">
                <div className="flex items-baseline gap-3">
                  <span className="bg-[#F5C400] px-1.5 py-0.5 text-[11px] font-bold tracking-[0.08em] text-[#0A0A0A] tabular-nums">
                    {item.index}
                  </span>
                  <h3 className="font-serif text-[26px] sm:text-[30px] font-medium text-[#0A0A0A]">
                    {item.name}
                  </h3>
                </div>
                <span className="text-[12px] text-[#525252] whitespace-nowrap shrink-0">
                  {item.subtitle}
                </span>
              </div>
              <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-[#404040]">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-300 pt-6 text-[13px] text-[#525252]">
          <p>
            Bu bölüm tanıtım amaçlıdır; kesin ürün listesi ve içerikler için dijital menümüzü inceleyebilirsiniz.
          </p>
          <button
            type="button"
            onClick={onOpenMenuPage}
            className="inline-flex items-center gap-1.5 font-bold text-[#0A0A0A] border-b-2 border-[#F5C400] pb-0.5 transition-colors hover:text-[#525252] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Menüyü görüntüle
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
