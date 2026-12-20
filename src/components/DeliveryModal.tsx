import { useEffect } from 'react';
import { Phone, X } from 'lucide-react';
import { RESTAURANT } from '../data/restaurant';

interface DeliveryModalProps {
  open: boolean;
  onClose: () => void;
}

export function DeliveryModal({ open, onClose }: DeliveryModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/82 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delivery-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md border-2 border-[#0A0A0A] border-t-4 border-t-[#F5C400] bg-[#FFFFFF] p-7 sm:p-8 text-[#0A0A0A]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A]">
              Paket Servis
            </p>
            <h3 id="delivery-modal-title" className="mt-1 font-serif text-3xl text-[#0A0A0A]">
              Sipariş Bilgisi
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Pencereyi kapat"
            className="inline-flex h-10 w-10 items-center justify-center border border-neutral-300 text-[#0A0A0A] hover:border-[#0A0A0A] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-5 text-[14px] leading-relaxed text-[#404040]">
          Yemeksepeti üzerinden paket servisimiz mevcuttur. Doğrudan mağaza bağlantısı
          eklendiğinde bu buton sizi ilgili Yemeksepeti sayfasına yönlendirecektir.
        </p>

        <p className="mt-3 text-[14px] leading-relaxed text-[#404040]">
          Hemen sipariş vermek veya bilgi almak için telefon hatlarımızdan bize
          ulaşabilirsiniz:
        </p>

        <div className="mt-5 space-y-2 border-t border-neutral-200 pt-4">
          <a
            href={RESTAURANT.phones.primaryLine.href}
            className="flex items-center justify-between bg-[#F5C400] px-4 py-3 text-[15px] font-bold text-[#0A0A0A] transition-colors hover:bg-[#FFD11A] tabular-nums"
          >
            <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0A0A0A]">
              <Phone className="h-4 w-4 text-[#0A0A0A]" aria-hidden="true" />
              {RESTAURANT.phones.primaryLine.label}
            </span>
            {RESTAURANT.phones.primaryLine.display}
          </a>

          {RESTAURANT.phones.mobile.map((phone) => (
            <a
              key={phone.href}
              href={phone.href}
              className="flex items-center justify-between border border-neutral-300 px-4 py-3 text-[15px] font-semibold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] tabular-nums"
            >
              <span className="text-[13px] font-medium text-[#525252]">{phone.label}</span>
              {phone.display}
            </a>
          ))}
        </div>

        <p className="mt-5 text-[11px] leading-relaxed text-[#666666]">
          Yapılandırma notu: <code className="font-sans font-semibold text-[#0A0A0A]">src/data/restaurant.ts</code> içindeki <code className="font-sans font-semibold text-[#0A0A0A]">yemeksepetiUrl</code> alanına resmi restoran bağlantısı eklenebilir.
        </p>
      </div>
    </div>
  );
}
