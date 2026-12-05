import { ActivePage } from '../types';

interface FooterProps {
  onNavigate: (page: ActivePage) => void;
  onOpenBag: () => void;
}

export function Footer({ onNavigate, onOpenBag }: FooterProps) {
  return (
    <footer className="mt-12 bg-[#EAE3D2] border-t border-[#B5C0A8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <span className="wordmark-sheen text-xl sm:text-2xl font-bold italic uppercase tracking-[0.12em] block">
            Neematrika Arts
          </span>
          <p className="text-xs font-bold text-[#464F3E]">
            Bespoke Lighters · Sculpted Ashtrays · Mobile Purses · AirPods Covers
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm font-bold text-[#23291E]">
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="hover:text-[#647356] transition-colors whitespace-nowrap"
          >
            Shop &amp; Book
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="hover:text-[#647356] transition-colors whitespace-nowrap"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={onOpenBag}
            className="hover:text-[#647356] transition-colors whitespace-nowrap"
          >
            Booking Bag
          </button>
          <span className="text-xs font-bold text-[#556347] whitespace-nowrap">
            © 2026 Neematrika Arts
          </span>
        </div>
      </div>
    </footer>
  );
}
