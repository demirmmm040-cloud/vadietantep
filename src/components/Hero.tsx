import { ArrowRight, ExternalLink, MapPin, Phone } from 'lucide-react';
import { HERO_VIDEO_SRC, RESTAURANT } from '../data/restaurant';

export function Hero() {
  return (
    <section
      id="ana-sayfa"
      className="relative flex min-h-[86svh] max-h-[960px] flex-col justify-between bg-[#0A0A0A] pt-[72px] text-[#FFFFFF] overflow-hidden"
    >
      {/* Tam genişlikte arka plan videosu */}
      <video
        src={HERO_VIDEO_SRC}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center scale-[1.01]"
      />

      {/* Yüksek kontrastlı okunabilirlik karartma katmanları */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/88 via-[#0A0A0A]/62 to-[#0A0A0A]/38"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/94 via-[#0A0A0A]/15 to-[#0A0A0A]/58"
        aria-hidden="true"
      />

      {/* Orta: Kapak Yazıları */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 items-center px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="max-w-2xl">
          <p className="inline-block border-b-2 border-[#F5C400] pb-1 text-[12px] font-bold tracking-[0.18em] uppercase text-[#F5C400]">
            {RESTAURANT.neighborhood} · {RESTAURANT.district} · {RESTAURANT.city}
          </p>

          <h1 className="mt-6 font-serif text-[clamp(2.85rem,5.8vw,5.1rem)] font-bold leading-[1.05] tracking-[-0.015em] text-[#FFFFFF] drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
            Açsan Doğru <span className="text-[#F5C400]">Yerdesin.</span>
          </h1>

          <p className="mt-6 max-w-[46ch] text-[16px] sm:text-[18px] leading-[1.72] text-[#F2F2F2] drop-shadow-[0_1px_12px_rgba(0,0,0,0.55)]">
            Gerçek döner lezzetini, özenli sunum ve sıcak bir restoran deneyimiyle keşfedin.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href="#menu"
              className="inline-flex min-h-[50px] items-center gap-2.5 bg-[#F5C400] px-7 py-3.5 text-[13px] font-bold tracking-[0.07em] uppercase text-[#0A0A0A] transition-colors duration-200 hover:bg-[#FFD11A] whitespace-nowrap shrink-0"
            >
              Menüyü Keşfet
              <ArrowRight className="h-4 w-4 text-[#0A0A0A]" aria-hidden="true" />
            </a>

            <a
              href="#iletisim"
              className="inline-flex min-h-[50px] items-center gap-2 border-b-2 border-[#F5C400] px-1 py-2 text-[13px] font-semibold tracking-[0.06em] uppercase text-[#FFFFFF] transition-colors duration-200 hover:text-[#F5C400] whitespace-nowrap shrink-0"
            >
              Bizi Ziyaret Edin
            </a>
          </div>

          {/* Mobil hızlı aksiyon bağlantıları */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/20 pt-5 text-[13px] text-[#E5E5E5] sm:hidden">
            <a
              href={RESTAURANT.phones.primaryLine.href}
              className="inline-flex items-center gap-2 font-semibold text-[#FFFFFF] tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-[#F5C400]" aria-hidden="true" />
              {RESTAURANT.phones.primaryLine.display}
            </a>
            <a
              href={RESTAURANT.links.onlineMenu}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#F5C400]"
            >
              Dijital Menü
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Alt tam genişlikte operasyon şeridi */}
      <div className="relative z-10 border-t border-white/15 bg-[#0A0A0A]/55 backdrop-blur-[2px]">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-4 px-5 py-5 text-[13px] sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:gap-6 lg:px-12 lg:py-6">
          <div className="flex items-center justify-between lg:block">
            <span className="text-[11px] uppercase tracking-[0.14em] text-[#C4C4C4]">Anlayış</span>
            <p className="mt-0.5 font-serif text-[19px] italic font-medium text-[#F5C400]">
              {RESTAURANT.communicationLine}
            </p>
          </div>

          <div className="flex items-center justify-between lg:block">
            <span className="text-[11px] uppercase tracking-[0.14em] text-[#C4C4C4]">Kapanış Saati</span>
            <p className="mt-0.5 font-semibold text-[#FFFFFF] tabular-nums">
              {RESTAURANT.openingHours.confirmedClosing}
              <span className="ml-2 text-xs font-normal text-[#C4C4C4]">· Açılış güncelleniyor</span>
            </p>
          </div>

          <div className="flex items-center justify-between lg:block">
            <span className="text-[11px] uppercase tracking-[0.14em] text-[#C4C4C4]">Konum</span>
            <a
              href={RESTAURANT.links.googleMapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-[#FFFFFF] transition-colors hover:text-[#F5C400]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#F5C400] shrink-0" aria-hidden="true" />
              <span>35003 Nolu Cadde 16/A</span>
            </a>
          </div>

          <div className="flex items-center justify-between lg:block">
            <span className="text-[11px] uppercase tracking-[0.14em] text-[#C4C4C4]">Çağrı Hattı</span>
            <a
              href={RESTAURANT.phones.primaryLine.href}
              className="mt-0.5 block font-bold text-[#FFFFFF] transition-colors hover:text-[#F5C400] tabular-nums"
            >
              {RESTAURANT.phones.primaryLine.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
