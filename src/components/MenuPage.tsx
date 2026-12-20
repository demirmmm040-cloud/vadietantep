import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Bike, MapPin, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { EditorialMediaFrame } from './EditorialMediaFrame';
import { MENU_CATEGORIES, MENU_PRODUCTS, type MenuCategoryId } from '../data/menu';
import { RESTAURANT } from '../data/restaurant';

interface MenuPageProps {
  onBackHome: (sectionId?: string) => void;
  onDeliveryClick: () => void;
}

type FilterValue = 'all' | MenuCategoryId;

const FILTER_TABS: Array<{ id: FilterValue; label: string }> = [
  { id: 'all', label: 'Tümü' },
  { id: 'et-doner', label: 'Et Döner' },
  { id: 'icecekler', label: 'İçecekler' },
];

export function MenuPage({ onBackHome, onDeliveryClick }: MenuPageProps) {
  const [filter, setFilter] = useState<FilterValue>('all');

  const visibleCategories =
    filter === 'all'
      ? MENU_CATEGORIES
      : MENU_CATEGORIES.filter((cat) => cat.id === filter);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A]">
      {/* Üst sabit menü barı */}
      <header className="sticky top-0 z-40 border-b border-[#F5C400]/25 bg-[#0A0A0A]">
        <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <button
            type="button"
            onClick={() => onBackHome()}
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#FFFFFF] transition-colors hover:text-[#F5C400] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 text-[#F5C400]" aria-hidden="true" />
            Ana Sayfa
          </button>

          <button
            type="button"
            onClick={() => onBackHome()}
            className="hidden sm:inline-flex whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="Vadi Döner Kebap ana sayfa"
          >
            <BrandMark tone="light" compact />
          </button>

          <a
            href={RESTAURANT.links.googleMapsDirections}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#F5C400] px-4 sm:px-5 py-2.5 text-[12px] font-bold tracking-[0.08em] uppercase text-[#0A0A0A] transition-colors hover:bg-[#FFD11A] whitespace-nowrap shrink-0"
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            Yol Tarifi
          </a>
        </div>
      </header>

      {/* Kapak bandı */}
      <section className="bg-[#0A0A0A] py-14 sm:py-20 text-[#FFFFFF]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="inline-block border-b-2 border-[#F5C400] pb-1 text-[12px] font-bold tracking-[0.18em] uppercase text-[#F5C400]">
                {RESTAURANT.brandName} · Ürünler
              </p>
              <h1 className="mt-4 font-serif text-[clamp(2.4rem,4.6vw,4rem)] font-semibold leading-[1.08] text-[#FFFFFF]">
                Menümüz
              </h1>
              <p className="mt-3 max-w-[52ch] text-[15px] sm:text-[16px] leading-relaxed text-[#D4D4D4]">
                Et döner çeşitlerimiz ve soğuk içeceklerimizi aşağıda inceleyebilirsiniz.
              </p>
            </div>

            {/* Kategori filtreleri */}
            <div
              className="flex flex-wrap items-center gap-1 border border-white/20 bg-[#141414] p-1 self-start lg:self-end"
              role="tablist"
              aria-label="Menü kategorileri"
            >
              {FILTER_TABS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`px-4 py-2 text-[12px] font-bold uppercase tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#F5C400] text-[#0A0A0A]'
                        : 'text-[#E5E5E5] hover:text-[#F5C400]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Ürün Kategorileri */}
      <main className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-20">
        {visibleCategories.map((category) => {
          const items = MENU_PRODUCTS.filter((p) => p.category === category.id);
          const isDrinks = category.id === 'icecekler';

          return (
            <section key={category.id} aria-labelledby={`cat-${category.id}`}>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b-2 border-[#0A0A0A] pb-5">
                <div>
                  <span className="bg-[#F5C400] px-2 py-0.5 text-[11px] font-bold tracking-[0.12em] text-[#0A0A0A] tabular-nums">
                    {category.index}
                  </span>
                  <h2
                    id={`cat-${category.id}`}
                    className="mt-2 font-serif text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-tight text-[#0A0A0A]"
                  >
                    {category.title}
                  </h2>
                </div>
                <p className="text-[13px] sm:text-[14px] text-[#525252]">
                  {category.subtitle}
                </p>
              </div>

              <div
                className={`mt-10 grid gap-7 ${
                  isDrinks
                    ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
                    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {items.map((product) => (
                  <article
                    key={product.id}
                    className="group flex flex-col border border-neutral-200 bg-[#FFFFFF] transition-colors hover:border-[#0A0A0A]"
                  >
                    {isDrinks ? (
                      product.media.src ? (
                        <div className="flex aspect-[4/3] w-full items-center justify-center border-b border-neutral-100 bg-[#FFFFFF] p-4 sm:p-5">
                          <img
                            src={product.media.src}
                            alt={product.media.alt}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                      ) : (
                        <div
                          className="flex aspect-[4/3] w-full flex-col items-center justify-center border-b border-neutral-200 bg-[#F6F6F6] p-6 text-center"
                          aria-label={product.name}
                        >
                          <span className="h-[2px] w-8 bg-[#F5C400]" aria-hidden="true" />
                          <span className="mt-3 font-serif text-[26px] font-semibold tracking-tight text-[#0A0A0A]">
                            Cola
                          </span>
                          <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#525252]">
                            {product.size ?? 'Soğuk İçecek'}
                          </span>
                        </div>
                      )
                    ) : (
                      <EditorialMediaFrame
                        media={product.media}
                        aspectClass="aspect-[3/2]"
                        className="w-full"
                      />
                    )}
                    <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-serif text-[23px] font-semibold leading-snug text-[#0A0A0A]">
                          {product.name}
                        </h3>
                        {product.size && product.options.length === 0 && (
                          <span className="text-[12px] font-medium text-[#737373] whitespace-nowrap shrink-0 tabular-nums">
                            {product.size}
                          </span>
                        )}
                      </div>

                      {product.options.length > 0 ? (
                        <ul className="divide-y divide-neutral-200 border-t border-neutral-200">
                          {product.options.map((opt, idx) => (
                            <li
                              key={`${product.id}-${opt.size ?? opt.label}-${idx}`}
                              className="flex items-baseline justify-between gap-3 py-2.5 text-[13px]"
                            >
                              <div className="min-w-0">
                                <span className="font-medium text-[#171717]">
                                  {opt.label === product.name && opt.size ? opt.size : opt.label}
                                </span>
                                {opt.label !== product.name && opt.size && (
                                  <span className="ml-1.5 text-[12px] text-[#737373] tabular-nums">
                                    ({opt.size})
                                  </span>
                                )}
                              </div>
                              {opt.price ? (
                                <span className="font-bold text-[#0A0A0A] whitespace-nowrap shrink-0 tabular-nums">
                                  {opt.price}
                                </span>
                              ) : (
                                <span
                                  className="text-[12px] font-medium text-[#737373] whitespace-nowrap shrink-0"
                                  title="Fiyat bilgisi için iletişime geçiniz"
                                >
                                  Sorunuz
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      ) : product.price ? (
                        <div className="mt-auto flex items-baseline justify-between gap-2 border-t border-neutral-200 pt-3.5">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#737373]">
                            Fiyat
                          </span>
                          <span className="text-[18px] font-bold text-[#0A0A0A] whitespace-nowrap shrink-0 tabular-nums">
                            {product.price}
                          </span>
                        </div>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}

        {/* Alt bilgi & hızlı iletişim bandı */}
        <section className="border-t-4 border-[#F5C400] bg-[#0A0A0A] p-8 sm:p-12 text-[#FFFFFF]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F5C400]">
                {RESTAURANT.slogan}
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#FFFFFF]">
                Sipariş veya Bilgi İçin Bize Ulaşın
              </h2>
              <p className="mt-2 text-[14px] text-[#C4C4C4]">
                {RESTAURANT.fullAddress}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={RESTAURANT.phones.primaryLine.href}
                className="inline-flex min-h-[48px] items-center gap-2 bg-[#F5C400] px-6 py-3 text-[12px] font-bold tracking-[0.08em] uppercase text-[#0A0A0A] hover:bg-[#FFD11A] whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {RESTAURANT.phones.primaryLine.display}
              </a>

              {RESTAURANT.links.yemeksepetiUrl ? (
                <a
                  href={RESTAURANT.links.yemeksepetiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 border border-white/30 px-5 py-3 text-[12px] font-bold tracking-[0.08em] uppercase text-[#FFFFFF] hover:border-[#F5C400] hover:text-[#F5C400] whitespace-nowrap shrink-0"
                >
                  <Bike className="h-4 w-4 text-[#F5C400]" aria-hidden="true" />
                  Paket Servis
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onDeliveryClick}
                  className="inline-flex min-h-[48px] items-center gap-2 border border-white/30 px-5 py-3 text-[12px] font-bold tracking-[0.08em] uppercase text-[#FFFFFF] hover:border-[#F5C400] hover:text-[#F5C400] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Bike className="h-4 w-4 text-[#F5C400]" aria-hidden="true" />
                  Paket Servis
                </button>
              )}

              <button
                type="button"
                onClick={() => onBackHome('iletisim')}
                className="inline-flex min-h-[48px] items-center gap-1.5 border border-white/20 px-5 py-3 text-[12px] font-semibold tracking-[0.08em] uppercase text-[#E5E5E5] hover:border-[#F5C400] hover:text-[#F5C400] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Konumumuz
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
