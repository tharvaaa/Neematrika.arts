import { Check, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { BOOKING_BATCHES, formatINR, MOTIF_OPTIONS } from '../data/catalog';
import {
  BookingBatch,
  CustomizationSelection,
  HardwareOption,
  MaterialSwatch,
  MotifOption,
  Product,
} from '../types';
import { ProductImage } from './ProductImage';

interface CustomizerDrawerProps {
  product: Product | null;
  initialSwatch?: MaterialSwatch;
  onClose: () => void;
  onAddToBag: (product: Product, customization: CustomizationSelection, unitPrice: number) => void;
}

export function CustomizerDrawer({
  product,
  initialSwatch,
  onClose,
  onAddToBag,
}: CustomizerDrawerProps) {
  const [selectedSwatch, setSelectedSwatch] = useState<MaterialSwatch | null>(null);
  const [selectedHardware, setSelectedHardware] = useState<HardwareOption | null>(null);
  const [fitOption, setFitOption] = useState<string>('');
  const [monogram, setMonogram] = useState<string>('');
  const [motif, setMotif] = useState<MotifOption>(MOTIF_OPTIONS[0]);
  const [batch, setBatch] = useState<BookingBatch>(BOOKING_BATCHES[0]);
  const [notes, setNotes] = useState<string>('');

  useEffect(() => {
    if (!product) return;
    setSelectedSwatch(initialSwatch ?? product.swatches[0]);
    setSelectedHardware(product.hardwareOptions[0]);
    setFitOption(product.fitOptions[0]);
    setMonogram('');
    setMotif(MOTIF_OPTIONS[0]);
    setBatch(BOOKING_BATCHES[0]);
    setNotes('');
  }, [product, initialSwatch]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  const activeSwatch = selectedSwatch ?? product?.swatches[0];
  const activeHardware = selectedHardware ?? product?.hardwareOptions[0];

  const unitPrice = product
    ? product.basePrice + motif.extraCost + batch.extraCost
    : 0;

  const handleConfirmAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!product || !activeSwatch || !activeHardware) return;
    onAddToBag(
      product,
      {
        swatch: activeSwatch,
        hardware: activeHardware,
        fitOption: fitOption || product.fitOptions[0],
        monogram: monogram.trim(),
        motif,
        batch,
        notes: notes.trim(),
      },
      unitPrice
    );
  };

  return (
    <AnimatePresence>
      {product && activeSwatch && activeHardware && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="customizer-drawer-title"
        >
          {/* Backdrop Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#23291E]/45 backdrop-blur-xs"
          />

          {/* Slide-Over Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="relative z-10 w-full max-w-xl h-dvh bg-[#F9F6EE] border-l border-[#B5C0A8] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-[#B5C0A8] bg-[#EAE3D2]/60 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#556347]">
                  {product.category} · Bespoke Studio
                </p>
                <h2
                  id="customizer-drawer-title"
                  className="text-base sm:text-xl font-bold text-[#23291E] truncate"
                >
                  {product.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close customizer"
                className="w-11 h-11 rounded-lg border border-[#B5C0A8] bg-[#F4F0E6] hover:bg-[#EAE3D2] text-[#23291E] flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <form
              id="customizer-form"
              onSubmit={handleConfirmAdd}
              className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 sm:py-6 space-y-6"
            >
              {/* Live Studio Preview Stage */}
              <div className="rounded-xl overflow-hidden border border-[#B5C0A8] bg-[#EAE3D2]">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <ProductImage
                    src={product.image}
                    alt={product.imageAlt}
                    label={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Live Spec Readout Bar */}
                <div className="px-4 py-3 bg-[#F4F0E6] border-t border-[#B5C0A8] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-xs font-bold text-[#23291E]">
                    <span
                      className="w-4 h-4 rounded border border-[#23291E]/30 inline-block shrink-0"
                      style={{ backgroundColor: activeSwatch.hex }}
                      aria-hidden="true"
                    />
                    <span>{activeSwatch.name}</span>
                    <span aria-hidden="true" className="text-[#7D8C6E]">
                      ·
                    </span>
                    <span>{activeHardware.name}</span>
                  </div>

                  <div className="text-xs font-bold text-[#556347]">
                    {monogram.trim() ? (
                      <span>
                        Mark: <span className="text-[#23291E] tracking-widest">{monogram.trim()}</span>
                      </span>
                    ) : (
                      <span>{motif.name}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* 1. Finish / Material Swatch */}
              <div className="space-y-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <label className="text-sm font-bold text-[#23291E]">
                    1. Surface &amp; Tone Finish
                  </label>
                  <span className="text-xs font-bold text-[#556347]">{activeSwatch.name}</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {product.swatches.map((swatch) => {
                    const isSelected = swatch.id === activeSwatch.id;
                    return (
                      <button
                        key={swatch.id}
                        type="button"
                        onClick={() => setSelectedSwatch(swatch)}
                        className={`p-2.5 rounded-lg border text-left transition-all duration-150 flex items-center gap-2.5 ${
                          isSelected
                            ? 'bg-[#EAE3D2] border-[#647356] ring-1 ring-[#647356]'
                            : 'bg-[#F4F0E6] border-[#B5C0A8] hover:border-[#7D8C6E]'
                        }`}
                      >
                        <span
                          className="w-5 h-5 rounded border border-[#23291E]/20 shrink-0"
                          style={{ backgroundColor: swatch.hex }}
                          aria-hidden="true"
                        />
                        <span className="text-xs font-bold text-[#23291E] truncate">
                          {swatch.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Hardware Tone */}
              <div className="space-y-2.5">
                <label className="text-sm font-bold text-[#23291E] block">
                  2. Hardware &amp; Clasp Accent
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {product.hardwareOptions.map((hw) => {
                    const isSelected = hw.id === activeHardware.id;
                    return (
                      <button
                        key={hw.id}
                        type="button"
                        onClick={() => setSelectedHardware(hw)}
                        className={`px-3 py-2.5 rounded-lg border text-xs font-bold flex items-center gap-2 transition-all duration-150 ${
                          isSelected
                            ? 'bg-[#647356] border-[#647356] text-[#F9F6EE]'
                            : 'bg-[#F4F0E6] border-[#B5C0A8] text-[#23291E] hover:border-[#7D8C6E]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-sm border border-black/15 shrink-0"
                          style={{ backgroundColor: hw.hex }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{hw.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Model / Size / Edition Fit */}
              <div className="space-y-2.5">
                <label
                  htmlFor="custom-fit-select"
                  className="text-sm font-bold text-[#23291E] block"
                >
                  3. Specification &amp; Sizing
                </label>
                <select
                  id="custom-fit-select"
                  value={fitOption}
                  onChange={(e) => setFitOption(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F4F0E6] border border-[#B5C0A8] focus:border-[#647356] focus:outline-none text-base sm:text-sm font-bold text-[#23291E]"
                >
                  {product.fitOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* 4. Engraving / Motif & Monogram */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-[#23291E] block">
                  4. Artwork Motif &amp; Monogram
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {MOTIF_OPTIONS.map((opt) => {
                    const isSelected = opt.id === motif.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setMotif(opt)}
                        className={`min-h-[44px] px-3 py-2.5 rounded-lg border text-left transition-all duration-150 flex items-center justify-between gap-2 ${
                          isSelected
                            ? 'bg-[#EAE3D2] border-[#647356] ring-1 ring-[#647356]'
                            : 'bg-[#F4F0E6] border-[#B5C0A8] hover:border-[#7D8C6E]'
                        }`}
                      >
                        <span className="text-xs font-bold text-[#23291E] truncate">
                          {opt.name}
                        </span>
                        <span className="text-xs font-bold tabular-nums text-[#556347] shrink-0">
                          {opt.extraCost === 0 ? 'Included' : `+${formatINR(opt.extraCost)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="monogram-input"
                    className="text-xs font-bold text-[#424B3A] block"
                  >
                    {product.monogramLabel}
                  </label>
                  <input
                    id="monogram-input"
                    type="text"
                    maxLength={12}
                    value={monogram}
                    onChange={(e) => setMonogram(e.target.value)}
                    placeholder="e.g. N.A. or 14.12.26"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F4F0E6] border border-[#B5C0A8] focus:border-[#647356] focus:outline-none text-base sm:text-sm font-bold text-[#23291E] placeholder:text-[#7D8C6E]"
                  />
                </div>
              </div>

              {/* 5. Crafting Batch Slot */}
              <div className="space-y-2.5">
                <label className="text-sm font-bold text-[#23291E] block">
                  5. Reserve Studio Crafting Batch
                </label>
                <div className="space-y-2">
                  {BOOKING_BATCHES.map((slot) => {
                    const isSelected = slot.id === batch.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setBatch(slot)}
                        className={`w-full px-3.5 py-2.5 rounded-lg border text-left flex items-center justify-between gap-3 transition-all duration-150 ${
                          isSelected
                            ? 'bg-[#EAE3D2] border-[#647356] ring-1 ring-[#647356]'
                            : 'bg-[#F4F0E6] border-[#B5C0A8] hover:border-[#7D8C6E]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                              isSelected
                                ? 'bg-[#647356] border-[#647356] text-[#F9F6EE]'
                                : 'border-[#7D8C6E]'
                            }`}
                          >
                            {isSelected && <Check className="w-2.5 h-2.5" />}
                          </span>
                          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2 min-w-0">
                            <span className="text-xs sm:text-sm font-bold text-[#23291E] truncate">
                              {slot.label}
                            </span>
                            <span className="text-xs font-semibold text-[#556347] whitespace-nowrap">
                              {slot.shipDate}
                            </span>
                          </div>
                        </div>
                        <span className="text-xs font-bold tabular-nums text-[#23291E] shrink-0">
                          {slot.extraCost === 0 ? 'Standard' : `+${formatINR(slot.extraCost)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 6. Artisan Notes */}
              <div className="space-y-1.5">
                <label
                  htmlFor="artisan-notes-input"
                  className="text-sm font-bold text-[#23291E] block"
                >
                  6. Special Placement or Gift Note (Optional)
                </label>
                <textarea
                  id="artisan-notes-input"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share font preference, monogram placement, or gift enclosure wording..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#F4F0E6] border border-[#B5C0A8] focus:border-[#647356] focus:outline-none text-base sm:text-sm font-medium text-[#23291E] placeholder:text-[#7D8C6E]"
                />
              </div>
            </form>

            {/* Footer Action Bar */}
            <div className="px-4 sm:px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-[#B5C0A8] bg-[#EAE3D2]/80 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#556347]">Bespoke Total</p>
                <p className="text-xl font-bold tabular-nums text-[#23291E]">
                  {formatINR(unitPrice)}
                </p>
              </div>

              <button
                type="submit"
                form="customizer-form"
                className="min-h-[46px] px-5 sm:px-6 py-3 rounded-lg bg-[#647356] hover:bg-[#526045] active:scale-[0.98] text-[#F9F6EE] text-sm font-bold whitespace-nowrap transition-all duration-200 shadow-[0_8px_20px_-6px_rgba(100,115,86,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23291E]"
              >
                Add to Booking Bag
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
