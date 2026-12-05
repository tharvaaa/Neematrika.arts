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
    <header className="sticky top-0 z-40 bg-[#F4F0E6]/95 backdrop-blur-md border-b border-[#B5C0A8]">
      {/* Row 1: Only the Name of the Page in Bold Cursive */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-2 sm:py-3 flex items-center justify-start">
        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="wordmark-sheen min-h-[40px] flex items-center text-xl sm:text-[28px] font-bold italic uppercase tracking-[0.08em] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#647356]"
        >
          Neematrika Arts
        </button>
      </div>

      {/* Row 2: Short Navigation Bar Below the Name */}
      <div className="border-t border-[#B5C0A8]/75 bg-[#EAE3D2]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-11 flex items-center justify-between gap-4">
          <nav aria-label="Primary" className="flex items-center gap-5 sm:gap-8">
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className={`relative h-11 flex items-center text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#647356] ${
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
                  className="absolute left-0 right-0 bottom-0 h-[2.5px] bg-[#7D8C6E] rounded-full"
                />
              )}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className={`relative h-11 flex items-center text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#647356] ${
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
                  className="absolute left-0 right-0 bottom-0 h-[2.5px] bg-[#7D8C6E] rounded-full"
                />
              )}
            </button>
          </nav>

          <button
            type="button"
            onClick={onOpenBag}
            className="min-h-[34px] px-3 sm:px-4 py-1.5 rounded-lg bg-[#647356] hover:bg-[#526045] active:scale-[0.98] text-[#F9F6EE] text-xs sm:text-sm font-bold tracking-tight whitespace-nowrap shrink-0 transition-all duration-200 shadow-[0_4px_14px_-4px_rgba(100,115,86,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23291E]"
          >
            Booking Bag (<span className="tabular-nums">{bagCount}</span>)
          </button>
        </div>
      </div>
    </header>
  );
}
