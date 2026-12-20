import { ABOUT_MEDIA_SECONDARY, RESTAURANT } from '../data/restaurant';
import { EditorialMediaFrame } from './EditorialMediaFrame';

export function AboutSection() {
  return (
    <section id="hakkimizda" className="bg-[#F6F6F6] py-20 sm:py-28 text-[#0A0A0A] border-t border-neutral-200">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Sol: Metin ve editoryal giriş */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="inline-block border-b-2 border-[#F5C400] pb-1 text-[12px] font-bold tracking-[0.16em] uppercase text-[#0A0A0A]">
              Hakkımızda
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.25rem,3.8vw,3.4rem)] font-medium leading-[1.08] text-[#0A0A0A]">
              Lezzetin Buluşma Noktası.
            </h2>

            <div className="my-7 h-[2px] w-16 bg-[#F5C400]" aria-hidden="true" />

            <p className="drop-cap text-[15px] sm:text-[16px] leading-[1.82] text-[#262626] max-w-[54ch]">
              Vadi Döner Kebap, Gaziantep’in Şehitkamil ilçesi İbrahimli bölgesinde Türk döner
              kültürünü özenli sunum ve samimi bir restoran atmosferiyle bir araya getirir.
              Yaprak döner, et döner ve İskender odağındaki mutfağımızda her misafire doyurucu,
              temiz ve keyifli bir sofra deneyimi sunmayı hedefliyoruz.
            </p>

            <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.82] text-[#404040] max-w-[54ch]">
              Restoranda ağırladığımız misafirlerimizin yanı sıra gel-al ve paket servis
              seçeneklerimizle aynı özeni sofranıza ulaştırıyoruz.
            </p>

            {/* Doğrulanmış işletme özeti */}
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-neutral-200 pt-7">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#666666]">
                  Mutfak Odağı
                </dt>
                <dd className="mt-1.5 font-serif text-xl font-semibold text-[#0A0A0A]">
                  Et Döner &amp; İskender
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#666666]">
                  Servis Modeli
                </dt>
                <dd className="mt-1.5 font-serif text-xl font-semibold text-[#0A0A0A]">
                  Restoran &amp; Paket Servis
                </dd>
              </div>
            </dl>
          </div>

          {/* Sağ: Resmi logo vitrini + atmosfer karesi */}
          <div className="lg:col-span-7 space-y-6">
            <figure className="group">
              <div className="overflow-hidden border border-[#0A0A0A] bg-[#0A0A0A]">
                <EditorialMediaFrame
                  media={RESTAURANT.brandLogo}
                  aspectClass="aspect-[16/10]"
                  showCaptionOverlay={false}
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-[12px] text-[#525252]">
                <span className="font-serif text-[16px] italic text-[#0A0A0A]">
                  {RESTAURANT.brandLogo.title} — {RESTAURANT.brandLogo.caption}
                </span>
                <span className="tracking-[0.08em] uppercase text-[11px] font-semibold text-[#0A0A0A]">
                  {RESTAURANT.brandLogo.aspectNote}
                </span>
              </figcaption>
            </figure>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
              <figure className="sm:col-span-7">
                <EditorialMediaFrame
                  media={ABOUT_MEDIA_SECONDARY}
                  aspectClass="aspect-[4/3] sm:aspect-[5/4]"
                />
                <figcaption className="mt-2.5 text-[12px] italic font-serif text-[#525252]">
                  {ABOUT_MEDIA_SECONDARY.figureCode} — {ABOUT_MEDIA_SECONDARY.title}
                </figcaption>
              </figure>

              <div className="sm:col-span-5 border-t-2 border-[#F5C400] pt-5 pb-2">
                <p className="font-serif text-[26px] leading-[1.2] italic text-[#0A0A0A]">
                  “{RESTAURANT.slogan}”
                </p>
                <p className="mt-3 text-[13px] font-semibold leading-relaxed text-[#262626]">
                  {RESTAURANT.communicationLine}
                </p>
                <p className="mt-4 text-[12px] tracking-[0.06em] text-[#666666]">
                  {RESTAURANT.addressLine1}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
