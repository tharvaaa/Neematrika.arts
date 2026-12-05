import { ImagePlus, RefreshCw, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useRef, useState } from 'react';
import {
  BOOKING_BATCHES,
  CATALOG_PRODUCTS,
  formatINR,
  HARDWARE_OPTIONS,
  STUDIO_SWATCHES,
} from '../data/catalog';
import { CustomizationSelection, Product } from '../types';

interface ReferenceCustomSectionProps {
  onAddCustomReferenceToBag: (
    product: Product,
    customization: CustomizationSelection,
    unitPrice: number
  ) => void;
}

const APPLICATION_STYLES = [
  'Line Engraving / Etch',
  'Hand-Painted Finish',
  'Debossed Texture Match',
];

const REFERENCE_TIERS = [
  {
    id: 'standard',
    label: 'Standard Adaptation',
    detail: 'Clean silhouette or motif inspired by your image',
    extraCost: 0,
  },
  {
    id: 'detailed',
    label: 'Detailed Artwork Transfer',
    detail: 'Intricate fine-line illustration or multi-tone detail',
    extraCost: 150,
  },
  {
    id: 'bespoke',
    label: 'Full Studio Bespoke Match',
    detail: 'Custom color match & dedicated artisan proof',
    extraCost: 250,
  },
];

export function ReferenceCustomSection({
  onAddCustomReferenceToBag,
}: ReferenceCustomSectionProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedBaseProduct, setSelectedBaseProduct] = useState<Product>(
    CATALOG_PRODUCTS[0]
  );
  const [selectedSwatch, setSelectedSwatch] = useState(STUDIO_SWATCHES[0]);
  const [selectedHardware, setSelectedHardware] = useState(HARDWARE_OPTIONS[0]);
  const [applicationStyle, setApplicationStyle] = useState(APPLICATION_STYLES[0]);
  const [tierId, setTierId] = useState(REFERENCE_TIERS[0].id);
  const [monogram, setMonogram] = useState('');
  const [notes, setNotes] = useState('');

  const [referenceDataUrl, setReferenceDataUrl] = useState<string>('');
  const [referenceName, setReferenceName] = useState<string>('');
  const [referenceSizeLabel, setReferenceSizeLabel] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const activeTier =
    REFERENCE_TIERS.find((t) => t.id === tierId) ?? REFERENCE_TIERS[0];

  // Keep total strictly within ₹500 to ₹1,500
  const calculatedPrice = Math.min(
    1500,
    Math.max(500, selectedBaseProduct.basePrice + activeTier.extraCost)
  );

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please upload an image file (PNG, JPG, WEBP, or SVG).');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setErrorMsg('Please choose a reference image smaller than 8 MB.');
      return;
    }

    setErrorMsg('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setReferenceDataUrl(reader.result);
        setReferenceName(file.name);
        const kb = Math.round(file.size / 1024);
        setReferenceSizeLabel(kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleClearImage = () => {
    setReferenceDataUrl('');
    setReferenceName('');
    setReferenceSizeLabel('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!referenceDataUrl) {
      setErrorMsg('Please upload a reference image so our studio can craft your custom piece.');
      return;
    }

    setErrorMsg('');
    const customProduct: Product = {
      ...selectedBaseProduct,
      id: `${selectedBaseProduct.id}-ref`,
      name: `Custom Reference ${selectedBaseProduct.category.slice(0, -1)}`,
    };

    onAddCustomReferenceToBag(
      customProduct,
      {
        swatch: selectedSwatch,
        hardware: selectedHardware,
        fitOption: selectedBaseProduct.fitOptions[0],
        monogram: monogram.trim(),
        motif: {
          id: `ref-${activeTier.id}`,
          name: activeTier.label,
          extraCost: activeTier.extraCost,
        },
        batch: BOOKING_BATCHES[0],
        notes: notes.trim(),
        referenceImageDataUrl: referenceDataUrl,
        referenceImageName: referenceName,
        referenceApplication: applicationStyle,
      },
      calculatedPrice
    );

    handleClearImage();
    setMonogram('');
    setNotes('');
  };

  return (
    <section
      id="reference-custom-section"
      className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-2xl bg-[#EAE3D2]/80 border border-[#B5C0A8] p-6 sm:p-10 lg:p-12 space-y-8"
      >
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#B5C0A8]">
          <div className="space-y-2">
            <p className="text-xs font-bold tracking-[0.14em] text-[#556347]">
              Custom Reference Studio · ₹500 to ₹1,500
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#23291E]">
              Create Your Custom Piece From a Reference Image
            </h2>
          </div>
          <p className="text-sm font-medium text-[#424B3A] max-w-md">
            Upload a sketch, pattern, botanical photo, or artwork. Our artisans adapt it directly onto your lighter, ashtray, mobile purse, or AirPods cover.
          </p>
        </div>

        {/* 2-Column Interactive Reference Builder */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
        >
          {/* Left: Reference Image Upload & Live Preview */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-bold text-[#23291E] block">
                1. Upload Reference Image
              </label>

              <input
                ref={fileInputRef}
                id="reference-image-upload"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
              />

              {referenceDataUrl ? (
                <div className="rounded-xl overflow-hidden border border-[#7D8C6E] bg-[#F9F6EE]">
                  <div className="aspect-[4/3] w-full bg-[#F4F0E6] overflow-hidden">
                    <img
                      src={referenceDataUrl}
                      alt={`Uploaded reference preview: ${referenceName}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="px-4 py-3 border-t border-[#B5C0A8] flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#23291E] truncate">
                        {referenceName}
                      </p>
                      <p className="text-xs font-semibold text-[#556347]">
                        {referenceSizeLabel} · Ready for Artisan Proof
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#B5C0A8] bg-[#F4F0E6] hover:bg-[#EAE3D2] text-xs font-bold text-[#23291E] transition-colors"
                      >
                        <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                        Replace
                      </button>
                      <button
                        type="button"
                        onClick={handleClearImage}
                        aria-label="Remove reference image"
                        className="p-1.5 rounded-lg border border-[#B5C0A8] bg-[#F4F0E6] hover:bg-[#EAE3D2] text-[#556347] hover:text-[#23291E] transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  className={`aspect-[4/3] rounded-xl border-2 border-dashed flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-all duration-200 ${
                    isDragging
                      ? 'border-[#647356] bg-[#7D8C6E]/15'
                      : 'border-[#7D8C6E]/70 bg-[#F9F6EE]/90 hover:border-[#647356] hover:bg-[#F9F6EE]'
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-[#EAE3D2] border border-[#B5C0A8] flex items-center justify-center mb-3 text-[#556347]">
                    <ImagePlus className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-bold text-[#23291E]">
                    Drop your reference photo here, or browse
                  </p>
                  <p className="text-xs font-semibold text-[#556347] mt-1">
                    Supports JPG, PNG, WEBP, SVG up to 8 MB
                  </p>
                </div>
              )}
            </div>

            {/* Application Method */}
            <div className="space-y-2.5">
              <label className="text-sm font-bold text-[#23291E] block">
                2. How Should We Apply Your Reference?
              </label>
              <div className="grid grid-cols-1 gap-2">
                {APPLICATION_STYLES.map((style) => {
                  const active = applicationStyle === style;
                  return (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setApplicationStyle(style)}
                      className={`px-4 py-2.5 rounded-lg border text-left text-xs sm:text-sm font-bold transition-all duration-150 ${
                        active
                          ? 'bg-[#647356] border-[#647356] text-[#F9F6EE]'
                          : 'bg-[#F9F6EE] border-[#B5C0A8] text-[#23291E] hover:border-[#7D8C6E]'
                      }`}
                    >
                      {style}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Base Piece, Finish, Tier & Booking CTA */}
          <div className="lg:col-span-7 rounded-xl bg-[#F9F6EE] border border-[#B5C0A8] p-6 sm:p-8 space-y-6">
            {/* Base Piece Selection */}
            <div className="space-y-2.5">
              <label className="text-sm font-bold text-[#23291E] block">
                3. Choose Base Piece
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CATALOG_PRODUCTS.map((item) => {
                  const active = selectedBaseProduct.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedBaseProduct(item)}
                      className={`px-4 py-3 rounded-lg border text-left flex items-center justify-between gap-2 transition-all duration-150 ${
                        active
                          ? 'bg-[#EAE3D2] border-[#647356] ring-1 ring-[#647356]'
                          : 'bg-[#F4F0E6] border-[#B5C0A8] hover:border-[#7D8C6E]'
                      }`}
                    >
                      <span className="text-xs sm:text-sm font-bold text-[#23291E] truncate">
                        {item.category}
                      </span>
                      <span className="text-xs sm:text-sm font-bold tabular-nums text-[#556347] shrink-0">
                        {formatINR(item.basePrice)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Finish & Hardware */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#23291E] block">
                  Base Surface Tone ({selectedSwatch.name})
                </label>
                <div className="flex items-center gap-2">
                  {STUDIO_SWATCHES.map((sw) => {
                    const active = sw.id === selectedSwatch.id;
                    return (
                      <button
                        key={sw.id}
                        type="button"
                        aria-label={`Select ${sw.name}`}
                        onClick={() => setSelectedSwatch(sw)}
                        className={`w-10 h-10 sm:w-8 sm:h-8 rounded-lg border transition-transform ${
                          active
                            ? 'scale-105 border-[#23291E] ring-2 ring-[#7D8C6E]/60'
                            : 'border-[#B5C0A8] hover:scale-105'
                        }`}
                        style={{ backgroundColor: sw.hex }}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="ref-hardware-select"
                  className="text-xs font-bold text-[#23291E] block"
                >
                  Hardware Trim
                </label>
                <select
                  id="ref-hardware-select"
                  value={selectedHardware.id}
                  onChange={(e) => {
                    const found = HARDWARE_OPTIONS.find((h) => h.id === e.target.value);
                    if (found) setSelectedHardware(found);
                  }}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F4F0E6] border border-[#B5C0A8] focus:border-[#647356] focus:outline-none text-base sm:text-sm font-bold text-[#23291E]"
                >
                  {HARDWARE_OPTIONS.map((hw) => (
                    <option key={hw.id} value={hw.id}>
                      {hw.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Craft Detail Tier */}
            <div className="space-y-2.5">
              <label className="text-sm font-bold text-[#23291E] block">
                4. Reference Detail Tier
              </label>
              <div className="space-y-2">
                {REFERENCE_TIERS.map((tier) => {
                  const active = tier.id === activeTier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setTierId(tier.id)}
                      className={`w-full px-4 py-2.5 rounded-lg border text-left flex items-center justify-between gap-3 transition-all duration-150 ${
                        active
                          ? 'bg-[#EAE3D2] border-[#647356] ring-1 ring-[#647356]'
                          : 'bg-[#F4F0E6] border-[#B5C0A8] hover:border-[#7D8C6E]'
                      }`}
                    >
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-[#23291E]">
                          {tier.label}
                        </p>
                        <p className="text-xs font-medium text-[#424B3A]">{tier.detail}</p>
                      </div>
                      <span className="text-xs font-bold tabular-nums text-[#556347] shrink-0">
                        {tier.extraCost === 0 ? 'Included' : `+${formatINR(tier.extraCost)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Monogram & Artisan Notes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="ref-monogram-input"
                  className="text-xs font-bold text-[#23291E] block"
                >
                  Optional Monogram / Initials
                </label>
                <input
                  id="ref-monogram-input"
                  type="text"
                  maxLength={12}
                  value={monogram}
                  onChange={(e) => setMonogram(e.target.value)}
                  placeholder="e.g. R.K. or 2026"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F4F0E6] border border-[#B5C0A8] focus:border-[#647356] focus:outline-none text-base sm:text-sm font-bold text-[#23291E] placeholder:text-[#7D8C6E]"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="ref-notes-input"
                  className="text-xs font-bold text-[#23291E] block"
                >
                  Placement &amp; Color Instructions
                </label>
                <input
                  id="ref-notes-input"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Center on front lid, keep sage background..."
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F4F0E6] border border-[#B5C0A8] focus:border-[#647356] focus:outline-none text-base sm:text-sm font-medium text-[#23291E] placeholder:text-[#7D8C6E]"
                />
              </div>
            </div>

            {errorMsg && (
              <p role="alert" className="text-xs font-bold text-[#7A3B2E]">
                {errorMsg}
              </p>
            )}

            {/* Footer Action & Price */}
            <div className="pt-4 border-t border-[#B5C0A8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#556347]">
                  Custom Reference Quote (₹500 – ₹1,500)
                </p>
                <p className="text-2xl font-bold tabular-nums text-[#23291E]">
                  {formatINR(calculatedPrice)}
                </p>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-lg bg-[#647356] hover:bg-[#526045] active:scale-[0.98] text-[#F9F6EE] text-sm font-bold whitespace-nowrap transition-all duration-200 shadow-[0_10px_24px_-8px_rgba(100,115,86,0.45)]"
              >
                Add Custom Creation to Bag
              </button>
            </div>
          </div>
        </form>
      </motion.div>
    </section>
  );
}
