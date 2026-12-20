import { useEffect, useState } from 'react';
import { Menu, MapPin, Phone, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { RESTAURANT } from '../data/restaurant';

const NAV_LINKS = [
  { href: '#ana-sayfa', label: 'Ana Sayfa' },
  { href: '#galeri', label: 'Videolar' },
  { href: '#hakkimizda', label: 'Hakkımızda' },
  { href: '#menu', label: 'Menü' },
  { href: '#iletisim', label: 'Konumumuz' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#0A0A0A]/96 backdrop-blur-md border-b border-[#F5C400]/25'
            : 'bg-[#0A0A0A] border-b border-white/10'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Tek satır marka logosu */}
          <a
            href="#ana-sayfa"
            className="whitespace-nowrap shrink-0 focus-visible:outline-offset-4"
            aria-label="Vadi Döner Kebap ana sayfa"
          >
            <BrandMark tone="light" compact />
          </a>

          {/* Zone 2: 5 yalın navigasyon bağlantısı */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Ana menü">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 text-[13px] font-medium tracking-[0.06em] text-[#E5E5E5] transition-colors duration-200 hover:text-[#F5C400] whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-[#F5C400] after:transition-transform after:duration-200 hover:after:scale-x-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Tek birincil aksiyon */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={RESTAURANT.links.googleMapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-[#F5C400] px-5 py-2.5 text-[12px] font-bold tracking-[0.08em] uppercase text-[#0A0A0A] transition-colors duration-200 hover:bg-[#FFD11A] whitespace-nowrap shrink-0"
            >
              <MapPin className="h-3.5 w-3.5 text-[#0A0A0A]" aria-hidden="true" />
              Yol Tarifi
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Menüyü aç"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-[#FFFFFF] transition-colors hover:border-[#F5C400] hover:text-[#F5C400] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobil Tam Ekran Çekmece */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0A0A0A] px-6 py-6 text-[#FFFFFF] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobil navigasyon menüsü"
        >
          <div className="flex items-center justify-between border-b border-white/12 pb-5">
            <a href="#ana-sayfa" onClick={() => setMobileOpen(false)}>
              <BrandMark tone="light" compact />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Menüyü kapat"
              className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-[#FFFFFF] hover:border-[#F5C400]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="my-auto flex flex-col divide-y divide-white/10" aria-label="Mobil menü">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline justify-between py-4 font-serif text-3xl text-[#FFFFFF] transition-colors hover:text-[#F5C400]"
              >
                <span>{link.label}</span>
                <span className="font-sans text-xs font-semibold tracking-[0.12em] text-[#F5C400] tabular-nums">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-3 border-t border-white/12 pt-5">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={RESTAURANT.links.googleMapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#F5C400] px-4 py-3 text-xs font-bold tracking-[0.08em] uppercase text-[#0A0A0A]"
              >
                <MapPin className="h-4 w-4 text-[#0A0A0A]" aria-hidden="true" />
                Yol Tarifi Al
              </a>
              <a
                href={RESTAURANT.phones.primaryLine.href}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-white/25 px-4 py-3 text-xs font-semibold tracking-[0.08em] uppercase text-[#FFFFFF] tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#F5C400]" aria-hidden="true" />
                {RESTAURANT.phones.primaryLine.display}
              </a>
            </div>
            <p className="text-center text-xs text-[#A3A3A3]">
              {RESTAURANT.addressLine1} · {RESTAURANT.openingHours.confirmedClosing} kapanış
            </p>
          </div>
        </div>
      )}
    </>
  );
}
