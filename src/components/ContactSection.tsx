import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bike,
  Clock,
  MapPin,
  Pause,
  Phone,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { LOCATION_VIDEO_SRC, RESTAURANT } from '../data/restaurant';

interface ContactSectionProps {
  onDeliveryClick: () => void;
}

const ROUTE_LANDMARKS = [
  'İbrahimli Merkez · Yılmazoğlu Park Otel güzergâhı',
  'Vadi Park’ın hemen yanında',
  'Çingene Kızı karşısından 30 metre ileride',
];

export function ContactSection({ onDeliveryClick }: ContactSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
    } else {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          video.muted = true;
          setMuted(true);
          video
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        });
    }
  };

  const toggleMute = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const video = videoRef.current;
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (video) {
      video.muted = nextMuted;
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress((video.currentTime / video.duration) * 100);
  };

  return (
    <section
      id="iletisim"
      className="bg-[#F6F6F6] py-20 sm:py-28 text-[#0A0A0A] border-t border-neutral-200"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="border-b border-neutral-300 pb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-block border-b-2 border-[#F5C400] pb-1 text-[12px] font-bold tracking-[0.16em] uppercase text-[#0A0A0A]">
              Konumumuz &amp; İletişim
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,3.6vw,3.3rem)] font-semibold leading-[1.08] text-[#0A0A0A]">
              Vadi Et Döner Nerede?
            </h2>
          </div>

          <a
            href={RESTAURANT.links.googleMapsDirections}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center gap-2 bg-[#0A0A0A] px-6 py-3 text-[12px] font-bold tracking-[0.08em] uppercase text-[#F5C400] transition-colors hover:bg-[#1F1F1F] self-start sm:self-end whitespace-nowrap shrink-0"
          >
            <MapPin className="h-4 w-4 text-[#F5C400]" aria-hidden="true" />
            Google Haritalar’da Yol Tarifi
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Sol: Adres, Yol Tarifi Noktaları, Telefonlar, Saatler */}
          <div className="lg:col-span-7 space-y-8">
            <div className="border border-neutral-200 border-t-2 border-t-[#F5C400] bg-[#FFFFFF] p-7 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-[28px] font-semibold text-[#0A0A0A]">
                    {RESTAURANT.brandUpper}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.7] text-[#333333]">
                    {RESTAURANT.addressLine1}
                    <br />
                    {RESTAURANT.addressLine2}
                  </p>
                </div>

                <a
                  href={RESTAURANT.links.googleMapsSearch}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#0A0A0A]/25 px-4 py-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#F5C400] whitespace-nowrap shrink-0"
                >
                  Haritada Aç
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-6 border-t border-neutral-200 pt-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#525252]">
                  Videodaki Tarif Noktaları
                </p>
                <ul className="mt-3 space-y-2 text-[14px] text-[#262626]">
                  {ROUTE_LANDMARKS.map((landmark, idx) => (
                    <li key={landmark} className="flex items-baseline gap-3">
                      <span className="text-[11px] font-bold text-[#0A0A0A] bg-[#F5C400] px-1.5 py-0.5 tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{landmark}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Telefon Hatları & Çalışma Saatleri yan yana */}
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div className="border-t border-neutral-300 pt-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#525252]">
                  Telefon Hatları
                </p>
                <div className="mt-3 space-y-2.5">
                  <a
                    href={RESTAURANT.phones.primaryLine.href}
                    className="flex items-baseline justify-between border-b border-neutral-200 pb-2.5 transition-colors hover:text-[#525252]"
                  >
                    <span className="text-[13px] text-[#525252]">
                      {RESTAURANT.phones.primaryLine.label}
                    </span>
                    <span className="font-serif text-[26px] font-semibold text-[#0A0A0A] tabular-nums">
                      {RESTAURANT.phones.primaryLine.display}
                    </span>
                  </a>
                  {RESTAURANT.phones.mobile.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="flex items-baseline justify-between border-b border-neutral-200 pb-2.5 transition-colors hover:text-[#525252]"
                    >
                      <span className="text-[13px] text-[#525252]">{phone.label}</span>
                      <span className="text-[16px] font-semibold text-[#0A0A0A] tabular-nums">
                        {phone.display}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="border-t border-neutral-300 pt-5">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#525252]">
                  <Clock className="h-3.5 w-3.5 text-[#0A0A0A]" aria-hidden="true" />
                  Çalışma Saatleri
                </div>
                <dl className="mt-3 space-y-2 text-[14px]">
                  {RESTAURANT.openingHours.schedule.map((row) => (
                    <div key={row.dayRange} className="flex items-baseline justify-between gap-4">
                      <dt className="text-[#525252]">{row.dayRange}</dt>
                      <dd className="font-semibold text-[#0A0A0A] tabular-nums">{row.hours}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-[12px] leading-relaxed text-[#666666]">
                  {RESTAURANT.openingHours.note}
                </p>
              </div>
            </div>

            {/* Hızlı Aksiyonlar */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={RESTAURANT.phones.primaryLine.href}
                className="inline-flex min-h-[48px] items-center gap-2 bg-[#F5C400] px-6 py-3 text-[12px] font-bold tracking-[0.08em] uppercase text-[#0A0A0A] transition-colors hover:bg-[#FFD11A] whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Hemen Ara
              </a>

              {RESTAURANT.links.yemeksepetiUrl ? (
                <a
                  href={RESTAURANT.links.yemeksepetiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 border border-[#0A0A0A]/30 bg-[#FFFFFF] px-5 py-3 text-[12px] font-bold tracking-[0.08em] uppercase text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#F5C400] whitespace-nowrap shrink-0"
                >
                  <Bike className="h-4 w-4" aria-hidden="true" />
                  Paket Servis
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onDeliveryClick}
                  className="inline-flex min-h-[48px] items-center gap-2 border border-[#0A0A0A]/30 bg-[#FFFFFF] px-5 py-3 text-[12px] font-bold tracking-[0.08em] uppercase text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#F5C400] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Bike className="h-4 w-4" aria-hidden="true" />
                  Paket Servis
                </button>
              )}

              <a
                href={RESTAURANT.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-1.5 px-3 text-[13px] font-semibold text-[#0A0A0A] hover:text-[#525252] transition-colors"
              >
                Instagram
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={RESTAURANT.links.threads}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-1.5 px-3 text-[13px] font-semibold text-[#0A0A0A] hover:text-[#525252] transition-colors"
              >
                Threads
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Sağ: Konumumuz Yol Tarifi Videosu (9:16) */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[380px]">
              <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#0A0A0A] border-2 border-[#0A0A0A]">
                <video
                  ref={videoRef}
                  src={`${LOCATION_VIDEO_SRC}#t=0.3`}
                  playsInline
                  preload="metadata"
                  muted={muted}
                  onTimeUpdate={handleTimeUpdate}
                  onEnded={() => {
                    setProgress(0);
                    setIsPlaying(false);
                  }}
                  onClick={togglePlay}
                  className="h-full w-full object-cover cursor-pointer"
                  aria-label="Vadi Et Döner Nerede? Yol tarifi videosu"
                />

                {/* Üst ve alt hafif okunabilirlik geçişleri */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/60 to-transparent"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                  aria-hidden="true"
                />

                {/* Üst etiket ve ses kontrolü */}
                <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-4">
                  <span className="bg-[#F5C400] px-2.5 py-1 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0A0A0A]">
                    Konumumuz
                  </span>

                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={muted ? 'Sesi aç' : 'Sesi kapat'}
                    className="inline-flex h-10 w-10 items-center justify-center bg-[#0A0A0A]/80 border border-white/25 text-[#FFFFFF] transition-colors hover:border-[#F5C400] hover:text-[#F5C400] cursor-pointer"
                  >
                    {muted ? (
                      <VolumeX className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* Orta oynat/duraklat butonu */}
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Videoyu duraklat' : 'Yol tarifi videosunu oynat'}
                  className={`absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#F5C400] text-[#0A0A0A] shadow-lg transition-all duration-200 hover:bg-[#FFD11A] hover:scale-105 cursor-pointer ${
                    isPlaying ? 'opacity-0 hover:opacity-100 focus-visible:opacity-100' : 'opacity-100'
                  }`}
                >
                  {isPlaying ? (
                    <Pause className="h-6 w-6 fill-current" aria-hidden="true" />
                  ) : (
                    <Play className="h-6 w-6 fill-current translate-x-0.5" aria-hidden="true" />
                  )}
                </button>

                {/* İlerleme çubuğu */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1 bg-white/25"
                  aria-hidden="true"
                >
                  <div
                    className="h-full bg-[#F5C400] transition-[width] duration-150"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-3 z-10 flex items-center justify-between px-4 text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]/90">
                  <span>{isPlaying ? 'Oynatılıyor' : 'Yol tarifini izle'}</span>
                  <span className="text-[#F5C400] tabular-nums">9:16</span>
                </div>
              </div>

              <p className="mt-3 text-center lg:text-right text-[12px] text-[#525252]">
                Videoyu izleyerek <strong className="font-semibold text-[#0A0A0A]">Vadi Park</strong> yanındaki konumumuza kolayca ulaşabilirsiniz.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
