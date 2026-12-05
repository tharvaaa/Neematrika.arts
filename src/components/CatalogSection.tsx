import { SlidersHorizontal } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { formatINR } from '../data/catalog';
import { FilterCategory, MaterialSwatch, Product } from '../types';
import { ProductImage } from './ProductImage';

interface CatalogSectionProps {
  products: Product[];
  activeCategory: FilterCategory;
  onSelectCategory: (category: FilterCategory) => void;
  onOpenCustomizer: (product: Product, preselectedSwatch?: MaterialSwatch) => void;
}

const CATEGORIES: FilterCategory[] = [
  'All Pieces',
  'Lighters',
  'Ashtrays',
  'Mobile Purses',
  'AirPods Covers',
];

export function CatalogSection({
  products,
  activeCategory,
  onSelectCategory,
  onOpenCustomizer,
}: CatalogSectionProps) {
  const [selectedSwatches, setSelectedSwatches] = useState<Record<string, MaterialSwatch>>({});

  const filteredProducts =
    activeCategory === 'All Pieces'
      ? products
      : products.filter((p) => p.category === activeCategory);

  const handleCardSwatchClick = (productId: string, swatch: MaterialSwatch) => {
    setSelectedSwatches((prev) => ({ ...prev, [productId]: swatch }));
  };

  return (
    <section id="catalog-section" className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
      {/* Section Header + Kinetic Category Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#B5C0A8]">
        <div className="space-y-2">
          <p className="text-xs font-bold tracking-[0.14em] text-[#556347]">
            Studio Editions · Made to Order
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#23291E]">
            Bespoke Collection &amp; Booking
          </h2>
        </div>

        {/* Kinetic Segmented Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter bespoke products by category"
          className="flex items-center gap-1.5 p-1.5 rounded-xl bg-[#EAE3D2] border border-[#B5C0A8] overflow-x-auto no-scrollbar max-w-full"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`relative min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23291E] ${
                  isActive
                    ? 'text-[#F9F6EE]'
                    : 'text-[#23291E] hover:text-[#526045]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="category-kinetic-indicator"
                    transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                    className="absolute inset-0 rounded-lg bg-[#647356]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Gallery Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8 mt-9"
      >
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product, index) => {
            const activeSwatch = selectedSwatches[product.id] ?? product.swatches[0];

            return (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.38,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bespoke-card rounded-2xl overflow-hidden flex flex-col group"
              >
                {/* Uniform 4:3 Studio Image Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE3D2] border-b border-[#B5C0A8]/70">
                  <ProductImage
                    src={product.image}
                    alt={product.imageAlt}
                    label={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                  />
                  {/* Subtle hover sage border luminescence */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#7D8C6E]/0 group-hover:ring-[#7D8C6E]/45 transition-all duration-300"
                  />
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 gap-5">
                  <div className="space-y-3">
                    {/* Zero-pill metadata line */}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#556347]">
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.turnaround}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.editionNote}</span>
                    </div>

                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-lg sm:text-xl font-bold text-[#23291E] tracking-tight">
                        {product.name}
                      </h3>
                      <span className="text-lg sm:text-xl font-bold tabular-nums text-[#23291E] whitespace-nowrap shrink-0">
                        {formatINR(product.basePrice)}
                      </span>
                    </div>

                    <p className="text-sm font-medium leading-relaxed text-[#424B3A]">
                      {product.description}
                    </p>
                  </div>

                  {/* Interactive Finish Preview + Customize CTA */}
                  <div className="pt-4 border-t border-[#B5C0A8]/75 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center justify-between sm:justify-start gap-3">
                      <span className="text-xs font-bold text-[#424B3A]">
                        Finish: {activeSwatch.name}
                      </span>
                      <div className="flex items-center gap-2">
                        {product.swatches.map((swatch) => {
                          const selected = swatch.id === activeSwatch.id;
                          return (
                            <button
                              key={swatch.id}
                              type="button"
                              aria-label={`Select ${swatch.name} finish for ${product.name}`}
                              onClick={() => handleCardSwatchClick(product.id, swatch)}
                              className={`w-7 h-7 sm:w-6 sm:h-6 rounded-md border transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23291E] ${
                                selected
                                  ? 'scale-110 border-[#23291E] ring-2 ring-[#7D8C6E]/60'
                                  : 'border-[#B5C0A8] hover:scale-105'
                              }`}
                              style={{ backgroundColor: swatch.hex }}
                            />
                          );
                        })}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenCustomizer(product, activeSwatch)}
                      className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#647356] hover:bg-[#526045] active:scale-[0.98] text-[#F9F6EE] text-sm font-bold whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23291E]"
                    >
                      <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                      Customize &amp; Book
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
