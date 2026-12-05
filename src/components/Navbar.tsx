import { motion } from 'motion/react';
import { ActivePage } from '../types';

interface NavbarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
  bagCount: number;
  onOpenBag: () => void;
}

export function Navbar({
  activePage,
  onNavigate,
  bagCount,
  onOpenBag,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#F4F0E6]/92 backdrop-blur-md border-b border-[#B5C0A8]">
      <div className="max-w-7xl mx-auto px-3 sm:px-8 h-14 sm:h-[72px] flex items-center justify-between gap-2 sm:gap-8">
        {/* Zone 1: Brand Wordmark only (Strict No-Logo Rule) */}
        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="wordmark-sheen min-h-[44px] flex items-center text-[17px] sm:text-2xl md:text-[28px] font-bold tracking-[0.04em] sm:tracking-[0.12em] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#647356]"
        >
          Neematrika Arts
        </button>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label="Primary"
          className="flex items-center gap-3 sm:gap-8"
        >
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className={`relative min-h-[44px] flex items-center py-2 text-xs sm:text-[15px] font-bold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#647356] ${
              activePage === 'shop'
                ? 'text-[#23291E]'
                : 'text-[#4F5A45] hover:text-[#23291E]'
            }`}
          >
            Shop &amp; Book
            {activePage === 'shop' && (
              <motion.span
                layoutId="nav-active-underline"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute left-0 right-0 bottom-1.5 h-[2.5px] bg-[#7D8C6E] rounded-full"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className={`relative min-h-[44px] flex items-center py-2 text-xs sm:text-[15px] font-bold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#647356] ${
              activePage === 'contact'
                ? 'text-[#23291E]'
                : 'text-[#4F5A45] hover:text-[#23291E]'
            }`}
          >
            Contact
            {activePage === 'contact' && (
              <motion.span
                layoutId="nav-active-underline"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute left-0 right-0 bottom-1.5 h-[2.5px] bg-[#7D8C6E] rounded-full"
              />
            )}
          </button>
        </nav>

        {/* Zone 3: Booking Bag Primary Action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="min-h-[40px] sm:min-h-[44px] px-3 sm:px-5 py-2 rounded-lg bg-[#647356] hover:bg-[#526045] active:scale-[0.98] text-[#F9F6EE] text-xs sm:text-sm font-bold tracking-tight whitespace-nowrap shrink-0 transition-all duration-200 shadow-[0_6px_18px_-6px_rgba(100,115,86,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23291E]"
          >
            <span className="hidden sm:inline">Booking </span>Bag (<span className="tabular-nums">{bagCount}</span>)
          </button>
        </div>
      </div>
    </header>
  );
}
