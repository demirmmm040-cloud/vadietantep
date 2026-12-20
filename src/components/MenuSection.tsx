import { ArrowRight, Bike, BookOpen, Phone } from 'lucide-react';
import { MENU_CATEGORIES, MENU_PRODUCTS } from '../data/menu';
import { RESTAURANT } from '../data/restaurant';

interface MenuSectionProps {
  onDeliveryClick: () => void;
  onOpenMenuPage: () => void;
}

export function MenuSection({ onDeliveryClick, onOpenMenuPage }: MenuSectionProps) {
  const etDonerCount = MENU_PRODUCTS.filter((p) => p.category === 'et-doner').length;
  const drinksCount = MENU_PRODUCTS.filter((p) => p.category === 'icecekler').length;

  return (
    <section
      id="menu"
      className="relative bg-[#0A0A0A] py-20 sm:py-28 text-[#FFFFFF] overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 82% 28%, rgba(245, 196, 0, 0.1) 0%, rgba(10, 10, 10, 0) 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-center">
          {/* Sol: Menü açıklaması ve aksiyonlar */}
          <div className="lg:col-span-6">
            <p className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#F5C400]">
              Ürün Menümüz
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.3rem,4vw,3.6rem)] font-medium leading-[1.06] text-[#FFFFFF]">
              Tüm Ürünlerimizi Tek Sayfada İnceleyin.
            </h2>
            <p className="mt-5 max-w-[50ch] text-[15px] sm:text-[16px] leading-[1.78] text-[#D4D4D4]">
              Et döner çeşitlerimizi, gramaj seçeneklerini, fiyatlarımızı ve soğuk
              içeceklerimizi özel menü sayfamızdan görüntüleyebilirsiniz. Bu web
              sitesinde online sipariş işlemi yer almamaktadır.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenMenuPage}
                className="inline-flex min-h-[50px] items-center gap-2.5 bg-[#F5C400] px-7 py-3.5 text-[13px] font-bold tracking-[0.07em] uppercase text-[#0A0A0A] transition-colors duration-200 hover:bg-[#FFD11A] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Menüyü Görüntüle
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {RESTAURANT.links.yemeksepetiUrl ? (
                <a
                  href={RESTAURANT.links.yemeksepetiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center gap-2.5 border border-white/30 px-6 py-3.5 text-[13px] font-semibold tracking-[0.07em] uppercase text-[#FFFFFF] transition-colors duration-200 hover:border-[#F5C400] hover:text-[#F5C400] whitespace-nowrap shrink-0"
                >
                  <Bike className="h-4 w-4 text-[#F5C400]" aria-hidden="true" />
                  Paket Servis
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onDeliveryClick}
                  className="inline-flex min-h-[50px] items-center gap-2.5 border border-white/30 px-6 py-3.5 text-[13px] font-semibold tracking-[0.07em] uppercase text-[#FFFFFF] transition-colors duration-200 hover:border-[#F5C400] hover:text-[#F5C400] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Bike className="h-4 w-4 text-[#F5C400]" aria-hidden="true" />
                  Paket Servis
                </button>
              )}
            </div>

            <p className="mt-6 text-[13px] text-[#B8B8B8]">
              Telefonla bilgi için:{' '}
              <a
                href={RESTAURANT.phones.primaryLine.href}
                className="inline-flex items-center gap-1.5 font-semibold text-[#FFFFFF] underline decoration-[#F5C400] underline-offset-4 hover:text-[#F5C400] tabular-nums"
              >
                <Phone className="h-3.5 w-3.5 text-[#F5C400]" aria-hidden="true" />
                {RESTAURANT.phones.primaryLine.display}
              </a>
            </p>
          </div>

          {/* Sağ: Siyah-sarı menü özeti */}
          <div className="lg:col-span-6">
            <div className="border border-[#F5C400]/35 bg-[#141414] p-7 sm:p-10">
              <div className="flex items-baseline justify-between gap-4 border-b border-white/12 pb-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C400]">
                    Menü Kategorileri
                  </p>
                  <p className="mt-1 font-serif text-3xl text-[#FFFFFF]">
                    {RESTAURANT.brandName}
                  </p>
                </div>
                <span className="text-[11px] uppercase tracking-[0.12em] text-[#A3A3A3] whitespace-nowrap shrink-0 tabular-nums">
                  {MENU_PRODUCTS.length} ürün
                </span>
              </div>

              <ul className="divide-y divide-white/10">
                {MENU_CATEGORIES.map((category) => {
                  const count = category.id === 'et-doner' ? etDonerCount : drinksCount;
                  return (
                    <li
                      key={category.id}
                      className="flex items-baseline justify-between gap-4 py-5"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="text-[12px] font-bold tracking-[0.12em] text-[#F5C400] tabular-nums">
                          {category.index}
                        </span>
                        <div>
                          <span className="font-serif text-[25px] text-[#FFFFFF]">
                            {category.title}
                          </span>
                          <p className="mt-0.5 text-[13px] text-[#A3A3A3]">
                            {category.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="text-[12px] font-semibold text-[#F5C400] whitespace-nowrap shrink-0 tabular-nums">
                        {count} çeşit
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5">
                <p className="text-[12px] leading-relaxed text-[#B8B8B8] max-w-[36ch]">
                  Tüm ürün listesi, gramaj seçenekleri ve fiyatlar ayrı menü sayfasında yer alır.
                </p>
                <button
                  type="button"
                  onClick={onOpenMenuPage}
                  className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.1em] text-[#F5C400] transition-colors hover:text-[#FFFFFF] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Menüyü Aç
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
