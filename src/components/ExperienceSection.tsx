import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  EXPERIENCE_MEDIA,
  EXPERIENCE_PILLARS,
  RESTAURANT,
  SOFRA_PHOTOS,
} from '../data/restaurant';
import { EditorialMediaFrame } from './EditorialMediaFrame';

export function ExperienceSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedPhoto = selectedIndex !== null ? SOFRA_PHOTOS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % SOFRA_PHOTOS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + SOFRA_PHOTOS.length) % SOFRA_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [selectedIndex]);

  return (
    <section
      id="deneyim"
      className="bg-[#121212] py-20 sm:py-28 text-[#FFFFFF] overflow-hidden"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-stretch">
          {/* Sol: Büyük görsel çerçeve (Kabak Tatlısı) */}
          <div className="lg:col-span-7 group">
            <EditorialMediaFrame
              media={EXPERIENCE_MEDIA}
              aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[460px]"
              className="w-full"
            />
          </div>

          {/* Sağ: Atmosfer ve 3 ilke */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#F5C400]">
              Restoran Deneyimi
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,3.6vw,3.3rem)] font-medium leading-[1.08] text-[#FFFFFF]">
              Sıcak Atmosfer, Özenli Sunum.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.78] text-[#D4D4D4]">
              {RESTAURANT.brandName}’ta iyi bir öğün yalnızca lezzetle değil, masaya geliş
              biçimi ve ortamın huzuruyla anlam kazanır.
            </p>

            <div className="mt-9 divide-y divide-white/12 border-t border-white/12">
              {EXPERIENCE_PILLARS.map((pillar) => (
                <div key={pillar.number} className="py-5">
                  <div className="flex items-baseline gap-3">
                    <span className="text-[12px] font-bold tracking-[0.14em] text-[#F5C400] tabular-nums">
                      {pillar.number}
                    </span>
                    <h3 className="font-serif text-[23px] font-medium text-[#FFFFFF]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2 pl-7 text-[14px] leading-relaxed text-[#BFBFBF]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Alt: Sofradan & Mekândan Seçkiler (kalan 5 gerçek fotoğraf) */}
        <div className="mt-16 border-t border-white/12 pt-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
            <div>
              <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#F5C400]">
                İkramlar &amp; Atmosfer
              </p>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#FFFFFF]">
                Sofradan &amp; Mekândan Kareler
              </h3>
            </div>
            <p className="text-[13px] text-[#B8B8B8]">
              Fotoğrafları büyük görmek için üzerine dokunun.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
            {SOFRA_PHOTOS.map((photo, idx) => (
              <button
                key={photo.figureCode}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`${photo.title} — büyütmek için tıklayın`}
                className="group flex flex-col text-left cursor-pointer focus-visible:outline-offset-4"
              >
                <div className="relative w-full overflow-hidden border border-white/10">
                  <EditorialMediaFrame
                    media={photo}
                    aspectClass="aspect-[3/4]"
                    className="w-full"
                  />
                  <span
                    className="pointer-events-none absolute right-3 top-3 z-20 inline-flex h-8 w-8 items-center justify-center bg-[#F5C400] text-[#0A0A0A] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>
                <span className="mt-2.5 font-serif text-[17px] text-[#FFFFFF] group-hover:text-[#F5C400] transition-colors">
                  {photo.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Önizleme Modalı */}
      {selectedPhoto && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/94 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedPhoto.title} görsel önizleme`}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-[#121212] border border-[#F5C400]/35 p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/12">
              <div className="flex items-baseline gap-3">
                <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#F5C400] tabular-nums">
                  {selectedPhoto.figureCode}
                </span>
                <span className="font-serif text-xl text-[#FFFFFF]">
                  {selectedPhoto.title}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Önizlemeyi kapat"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-[#FFFFFF] transition-colors hover:border-[#F5C400] hover:text-[#F5C400] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 flex justify-center bg-[#0A0A0A]">
              <img
                src={selectedPhoto.src ?? undefined}
                alt={selectedPhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto object-contain"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 pt-2 text-[13px] text-[#D4D4D4]">
              <p>{selectedPhoto.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + SOFRA_PHOTOS.length) % SOFRA_PHOTOS.length
                    )
                  }
                  aria-label="Önceki fotoğraf"
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-[#FFFFFF] transition-colors hover:border-[#F5C400] hover:text-[#F5C400] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="px-2 text-[12px] tabular-nums text-[#FFFFFF]">
                  {selectedIndex + 1} / {SOFRA_PHOTOS.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % SOFRA_PHOTOS.length)
                  }
                  aria-label="Sonraki fotoğraf"
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-[#FFFFFF] transition-colors hover:border-[#F5C400] hover:text-[#F5C400] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
