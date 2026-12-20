import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { RESTAURANT, VIDEO_REELS, type VideoReelItem } from '../data/restaurant';

interface VideoCardProps {
  item: VideoReelItem;
  isActivePlaying: boolean;
  onRequestPlay: (id: string) => void;
  onStopPlay: (id: string) => void;
}

function VideoReelCard({
  item,
  isActivePlaying,
  onRequestPlay,
  onStopPlay,
}: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isActivePlaying) {
      video.play().catch(() => {
        // Tarayıcı sesli otomatik oynatmayı engellerse sessize alıp tekrar dene.
        video.muted = true;
        setMuted(true);
        video.play().catch(() => onStopPlay(item.id));
      });
    } else {
      video.pause();
    }
  }, [isActivePlaying, item.id, onStopPlay]);

  const handleTogglePlay = () => {
    if (!item.src || hasError) return;
    if (isActivePlaying) {
      onStopPlay(item.id);
    } else {
      onRequestPlay(item.id);
    }
  };

  const handleToggleMute = (e: React.MouseEvent<HTMLButtonElement>) => {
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

  const handleEnded = () => {
    setProgress(0);
    onStopPlay(item.id);
  };

  const showRealVideo = Boolean(item.src) && !hasError;

  return (
    <article className="snap-start shrink-0 w-[82vw] max-w-[360px] sm:w-[340px] lg:w-[372px] flex flex-col">
      <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#0A0A0A] border border-[#0A0A0A]">
        {showRealVideo && item.src ? (
          <>
            <video
              ref={videoRef}
              src={`${item.src}#t=0.2`}
              playsInline
              preload="metadata"
              muted={muted}
              onTimeUpdate={handleTimeUpdate}
              onEnded={handleEnded}
              onError={() => setHasError(true)}
              onClick={handleTogglePlay}
              className="h-full w-full object-cover cursor-pointer"
              aria-label={item.title}
            />

            {/* Hafif alt ve üst okunabilirlik gölgesi */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/60 to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
              aria-hidden="true"
            />

            {/* Üst bar: Numara & Ses kontrolü */}
            <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-4">
              <span className="bg-[#F5C400] px-2 py-0.5 text-[11px] font-bold tracking-[0.1em] text-[#0A0A0A] tabular-nums">
                {item.index}
              </span>

              <button
                type="button"
                onClick={handleToggleMute}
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

            {/* Orta Oynat / Duraklat butonu */}
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isActivePlaying ? 'Videoyu duraklat' : 'Videoyu oynat'}
              className={`absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#F5C400] text-[#0A0A0A] shadow-lg transition-all duration-200 hover:bg-[#FFD11A] hover:scale-105 cursor-pointer ${
                isActivePlaying ? 'opacity-0 hover:opacity-100 focus-visible:opacity-100' : 'opacity-100'
              }`}
            >
              {isActivePlaying ? (
                <Pause className="h-6 w-6 fill-current" aria-hidden="true" />
              ) : (
                <Play className="h-6 w-6 fill-current translate-x-0.5" aria-hidden="true" />
              )}
            </button>

            {/* Alt ilerleme çubuğu */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1 bg-white/25"
              aria-hidden="true"
            >
              <div
                className="h-full bg-[#F5C400] transition-[width] duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Oynatma durumu küçük etiket */}
            <div className="pointer-events-none absolute inset-x-0 bottom-3 z-10 flex items-center justify-between px-4 text-[11px] font-medium tracking-[0.08em] uppercase text-[#FFFFFF]/90">
              <span>{isActivePlaying ? 'Oynatılıyor' : 'İzlemek için dokun'}</span>
              <span className="tabular-nums text-[#F5C400]">{item.aspectNote}</span>
            </div>
          </>
        ) : (
          /* Video 2 & 3 için bekleme çerçevesi */
          <div className="relative flex h-full w-full flex-col justify-between p-6 text-[#FFFFFF] editorial-grain">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 75% 55% at 50% 42%, rgba(245, 196, 0, 0.1) 0%, rgba(10, 10, 10, 0.04) 70%)',
              }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-3 border border-[#F5C400]/28"
              aria-hidden="true"
            />

            <div className="relative z-10 flex items-center justify-between">
              <span className="bg-[#F5C400] px-2 py-0.5 text-[11px] font-bold tracking-[0.1em] text-[#0A0A0A] tabular-nums">
                {item.index}
              </span>
              <span className="text-[11px] tracking-[0.1em] text-[#A3A3A3] tabular-nums">
                {item.aspectNote}
              </span>
            </div>

            <div className="relative z-10 my-auto flex flex-col items-center text-center px-3">
              <div className="inline-flex h-16 w-16 items-center justify-center border border-[#F5C400]/45 text-[#F5C400]">
                <Film className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className="mt-5 font-serif text-2xl font-medium text-[#FFFFFF]">
                {item.title}
              </p>
              <p className="mt-2.5 max-w-[24ch] text-[13px] leading-relaxed text-[#B8B8B8]">
                {item.caption}
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between border-t border-white/12 pt-3 text-[11px] tracking-[0.08em] text-[#A3A3A3]">
              <span>Video bekleniyor</span>
              <span className="h-[2px] w-7 bg-[#F5C400]" aria-hidden="true" />
            </div>
          </div>
        )}
      </div>

      {/* Video alt başlığı */}
      <div className="mt-4 flex flex-col gap-1 border-b border-neutral-200 pb-3">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-[22px] font-medium leading-snug text-[#0A0A0A]">
            {item.title}
          </h3>
        </div>
        <p className="text-[13px] leading-relaxed text-[#525252]">{item.caption}</p>
      </div>
    </article>
  );
}

export function GallerySection() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    if (cards.length === 0) return;

    const scrollLeft = el.scrollLeft;
    let nearest = 0;
    let minDiff = Infinity;
    cards.forEach((card, idx) => {
      const diff = Math.abs(card.offsetLeft - el.offsetLeft - scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        nearest = idx;
      }
    });
    setActiveIndex(nearest);
  };

  const scrollToCard = (targetIdx: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const bounded = Math.max(0, Math.min(VIDEO_REELS.length - 1, targetIdx));
    const card = el.children[bounded] as HTMLElement | undefined;
    if (!card) return;
    el.scrollTo({
      left: card.offsetLeft - el.offsetLeft,
      behavior: 'smooth',
    });
    setActiveIndex(bounded);
  };

  return (
    <section id="galeri" className="bg-[#FFFFFF] py-20 sm:py-28 text-[#0A0A0A]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Başlık ve kaydırma okları */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between border-b border-neutral-200 pb-8">
          <div>
            <p className="inline-block border-b-2 border-[#F5C400] pb-1 text-[12px] font-bold tracking-[0.16em] uppercase text-[#0A0A0A]">
              {RESTAURANT.brandName} · Videolar
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,3.6vw,3.3rem)] font-medium leading-[1.08] text-[#0A0A0A]">
              Vadi’den Kareler
            </h2>
            <p className="mt-3 max-w-[50ch] text-[14px] leading-relaxed text-[#525252]">
              Restoranımızdan ve sofralarımızdan kısa videoları yana kaydırarak
              izleyebilirsiniz.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-end">
            <span className="text-[12px] font-semibold tracking-[0.12em] text-[#525252] tabular-nums pr-1">
              0{activeIndex + 1} / 0{VIDEO_REELS.length}
            </span>
            <button
              type="button"
              onClick={() => scrollToCard(activeIndex - 1)}
              aria-label="Önceki video"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#0A0A0A]/25 text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#F5C400] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToCard(activeIndex + 1)}
              aria-label="Sonraki video"
              className="inline-flex h-11 w-11 items-center justify-center bg-[#0A0A0A] text-[#F5C400] transition-colors hover:bg-[#F5C400] hover:text-[#0A0A0A] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Yana doğru kaydırmalı 3 video şeridi */}
        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          className="no-scrollbar mt-10 flex gap-6 sm:gap-7 overflow-x-auto snap-x snap-mandatory pb-2"
          aria-label="Vadi Döner Kebap videoları"
        >
          {VIDEO_REELS.map((item) => (
            <VideoReelCard
              key={item.id}
              item={item}
              isActivePlaying={playingId === item.id}
              onRequestPlay={(id) => setPlayingId(id)}
              onStopPlay={(id) => setPlayingId((curr) => (curr === id ? null : curr))}
            />
          ))}
        </div>

        {/* Alt hızlı seçim göstergesi */}
        <div className="mt-8 flex items-center justify-between gap-4 border-t border-neutral-200 pt-5">
          <div className="flex items-center gap-2" role="tablist" aria-label="Video seçici">
            {VIDEO_REELS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Video ${item.index}`}
                onClick={() => scrollToCard(idx)}
                className={`h-1.5 transition-all duration-200 cursor-pointer ${
                  idx === activeIndex
                    ? 'w-10 bg-[#F5C400]'
                    : 'w-5 bg-neutral-300 hover:bg-[#0A0A0A]'
                }`}
              />
            ))}
          </div>

          <p className="text-[12px] text-[#666666]">
            Yana kaydırın veya okları kullanın
          </p>
        </div>
      </div>
    </section>
  );
}
