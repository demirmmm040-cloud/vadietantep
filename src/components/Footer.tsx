import { ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { RESTAURANT } from '../data/restaurant';

interface FooterProps {
  onOpenMenuPage: () => void;
}

export function Footer({ onOpenMenuPage }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0A0A] text-[#E5E5E5] border-t border-[#F5C400]/30">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Marka ve Kısa Mesaj */}
          <div className="md:col-span-5">
            <a href="#ana-sayfa" aria-label="Vadi Döner Kebap ana sayfa">
              <BrandMark tone="light" />
            </a>
            <p className="mt-5 max-w-[38ch] font-serif text-[22px] italic text-[#F5C400]">
              “{RESTAURANT.slogan}”
            </p>
            <p className="mt-2 text-[14px] leading-relaxed text-[#B8B8B8]">
              {RESTAURANT.communicationLine} Gaziantep Şehitkamil İbrahimli’de et döner,
              yaprak döner ve İskender restoranı.
            </p>
          </div>

          {/* Navigasyon */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F5C400]">
              Sayfalar
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <a href="#ana-sayfa" className="hover:text-[#F5C400] transition-colors">
                  Ana Sayfa
                </a>
              </li>
              <li>
                <a href="#galeri" className="hover:text-[#F5C400] transition-colors">
                  Videolar
                </a>
              </li>
              <li>
                <a href="#hakkimizda" className="hover:text-[#F5C400] transition-colors">
                  Hakkımızda
                </a>
              </li>
              <li>
                <a href="#lezzetler" className="hover:text-[#F5C400] transition-colors">
                  Öne Çıkan Lezzetler
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#F5C400] transition-colors">
                  Menü
                </a>
              </li>
              <li>
                <a href="#iletisim" className="hover:text-[#F5C400] transition-colors">
                  Konumumuz
                </a>
              </li>
            </ul>
          </div>

          {/* İletişim & Sosyal */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F5C400]">
              İletişim
            </p>
            <address className="mt-4 not-italic space-y-2 text-[14px] text-[#D4D4D4]">
              <p>
                {RESTAURANT.addressLine1}
                <br />
                {RESTAURANT.addressLine2}
              </p>
              <div className="pt-2 space-y-1 tabular-nums">
                <p>
                  <a
                    href={RESTAURANT.phones.primaryLine.href}
                    className="font-bold text-[#FFFFFF] hover:text-[#F5C400] transition-colors"
                  >
                    {RESTAURANT.phones.primaryLine.display}
                  </a>
                </p>
                {RESTAURANT.phones.mobile.map((phone) => (
                  <p key={phone.href}>
                    <a
                      href={phone.href}
                      className="hover:text-[#F5C400] transition-colors"
                    >
                      {phone.display}
                    </a>
                  </p>
                ))}
              </div>
            </address>

            <div className="mt-5 flex flex-wrap items-center gap-5 text-[13px] font-semibold">
              <a
                href={RESTAURANT.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#F5C400] hover:text-[#FFFFFF] transition-colors"
              >
                Instagram
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={RESTAURANT.links.threads}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#F5C400] hover:text-[#FFFFFF] transition-colors"
              >
                Threads
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onOpenMenuPage}
                className="inline-flex items-center gap-1 text-[#FFFFFF] hover:text-[#F5C400] transition-colors cursor-pointer"
              >
                Menüyü Görüntüle
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/12 pt-6 text-[12px] text-[#A3A3A3] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {RESTAURANT.brandName}. Tüm hakları saklıdır.</p>
          <p>{RESTAURANT.openingHours.summary}</p>
        </div>
      </div>
    </footer>
  );
}
