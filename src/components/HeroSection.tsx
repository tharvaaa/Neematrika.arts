import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_IMAGE } from '../data/catalog';
import { FilterCategory } from '../types';
import { ProductImage } from './ProductImage';

interface HeroSectionProps {
  onExploreCatalog: (category?: FilterCategory) => void;
  onGoToContact: () => void;
}

const CRAFT_HIGHLIGHTS: {
  category: FilterCategory;
  title: string;
  detail: string;
  startingPrice: string;
}[] = [
  {
    category: 'Lighters',
    title: 'Custom Lighters',
    detail: 'Engraved brass & sage enamel',
    startingPrice: 'From ₹750',
  },
  {
    category: 'Ashtrays',
    title: 'Custom Ashtrays',
    detail: 'High-fired stoneware & brass',
    startingPrice: 'From ₹950',
  },
  {
    category: 'Mobile Purses',
    title: 'Mobile Purses',
    detail: 'Pebbled sage leather & piping',
    startingPrice: 'From ₹1,250',
  },
  {
    category: 'AirPods Covers',
    title: 'AirPods Covers',
    detail: 'Suede-lined & brass clasp',
    startingPrice: 'From ₹500',
  },
];

export function HeroSection({ onExploreCatalog, onGoToContact }: HeroSectionProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-6 sm:pt-10 pb-10">
      <div className="rounded-2xl bg-[#EAE3D2]/80 border border-[#B5C0A8] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Editorial Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8"
        >
          <div className="space-y-5">
            <p className="text-xs font-bold tracking-[0.14em] text-[#556347]">
              Bespoke Atelier · Handcrafted to Order
            </p>

            <h1 className="font-cursive-display text-[clamp(1.85rem,2.75vw,2.6rem)] leading-[1.12] tracking-[0.04em] text-[#23291E]">
              Tactile Everyday Objects, Tailored to Your Mark.
            </h1>

            <p className="text-[15px] sm:text-base font-medium leading-relaxed text-[#424B3A] max-w-md">
              Neematrika Arts crafts small-batch lighters, sculpted ceramic ashtrays, structured mobile purses, and monogrammed AirPods covers.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onExploreCatalog('All Pieces')}
              className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#647356] hover:bg-[#526045] active:scale-[0.98] text-[#F9F6EE] text-sm font-bold whitespace-nowrap shrink-0 transition-all duration-200 shadow-[0_10px_24px_-8px_rgba(100,115,86,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23291E]"
            >
              Customize &amp; Book
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onGoToContact}
              className="w-full sm:w-auto min-h-[46px] px-5 py-3.5 rounded-lg bg-[#F9F6EE]/85 hover:bg-[#F9F6EE] border border-[#7D8C6E] text-[#23291E] text-sm font-bold text-center whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#647356]"
            >
              Private Commissions
            </button>
          </div>
        </motion.div>

        {/* Full-Height Studio Showcase Image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 relative min-h-[260px] sm:min-h-[360px] lg:min-h-[460px] bg-[#EAE3D2]"
        >
          <ProductImage
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            label="Neematrika Arts Signature Collection"
            className="w-full h-full object-cover lg:h-full"
          />
        </motion.div>
      </div>

      {/* 4-Column Bespoke Craft Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
        {CRAFT_HIGHLIGHTS.map((item, idx) => (
          <motion.button
            key={item.category}
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: 0.08 + idx * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            onClick={() => onExploreCatalog(item.category)}
            className="text-left p-5 rounded-xl bg-[#F9F6EE]/90 border border-[#B5C0A8] hover:border-[#7D8C6E] hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-12px_rgba(100,115,86,0.3)] transition-all duration-200 flex flex-col justify-between gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#647356]"
          >
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm font-bold text-[#23291E]">{item.title}</span>
              <span className="text-xs font-bold tabular-nums text-[#556347] whitespace-nowrap">
                {item.startingPrice}
              </span>
            </div>
            <span className="text-xs font-semibold text-[#535E4A]">{item.detail}</span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
