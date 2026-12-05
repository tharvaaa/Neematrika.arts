import { motion } from 'motion/react';
import { ATELIER_IMAGE } from '../data/catalog';
import { ProductImage } from './ProductImage';

const CRAFT_STEPS = [
  {
    index: '01.',
    title: 'Select Finish & Hardware',
    detail:
      'Choose from sage-olive glazes, pebbled vegetable-tanned leathers, warm sand trims, and solid brushed brass clasps tailored to your device or piece.',
  },
  {
    index: '02.',
    title: 'Specify Engraving or Monogram',
    detail:
      'Add personal initials, dates, or studio botanical linework. Every engraving and blind deboss is centered and verified on a brass template before crafting.',
  },
  {
    index: '03.',
    title: 'Reserve Your Studio Batch',
    detail:
      'Lock a weekly small-batch crafting slot in your booking bag. Pieces ship in reusable warm linen dust pouches with insured doorstep delivery.',
  },
];

export function CraftsmanshipSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
      <div className="rounded-2xl bg-[#EAE3D2]/70 border border-[#B5C0A8] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Documentary Atelier Photo */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 rounded-xl overflow-hidden border border-[#B5C0A8] min-h-[280px] bg-[#EAE3D2]"
        >
          <ProductImage
            src={ATELIER_IMAGE.src}
            alt={ATELIER_IMAGE.alt}
            label="Neematrika Arts Studio Workbench"
            className="w-full h-full object-cover lg:h-full"
          />
        </motion.div>

        {/* Craft Process Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col justify-between gap-6"
        >
          <div className="space-y-3">
            <p className="text-xs font-bold tracking-[0.14em] text-[#556347]">
              Atelier Process · Small-Batch Studio
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#23291E]">
              How Each Custom Booking Is Made
            </h2>
          </div>

          <div className="divide-y divide-[#B5C0A8]">
            {CRAFT_STEPS.map((step) => (
              <div key={step.index} className="py-4 first:pt-2 last:pb-0 space-y-1.5">
                <h3 className="text-base font-bold text-[#23291E]">
                  <span className="tabular-nums text-[#556347] mr-2">{step.index}</span>
                  {step.title}
                </h3>
                <p className="text-sm font-medium leading-relaxed text-[#424B3A]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
