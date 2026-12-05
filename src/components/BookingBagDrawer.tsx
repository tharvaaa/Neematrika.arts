import { Minus, Plus, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect } from 'react';
import { formatINR } from '../data/catalog';
import { CustomizedCartItem } from '../types';
import { ProductImage } from './ProductImage';

interface BookingBagDrawerProps {
  isOpen: boolean;
  items: CustomizedCartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onProceedToPayment: () => void;
  onExploreCatalog: () => void;
}

export function BookingBagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToPayment,
  onExploreCatalog,
}: BookingBagDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-bag-title"
        >
          {/* Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#23291E]/45 backdrop-blur-xs"
          />

          {/* Slide-Over Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="relative z-10 w-full max-w-lg h-dvh bg-[#F9F6EE] border-l border-[#B5C0A8] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-[#B5C0A8] bg-[#EAE3D2]/60 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#556347]">
                  Reserved Atelier Pieces · <span className="tabular-nums">{totalCount}</span> Items
                </p>
                <h2
                  id="booking-bag-title"
                  className="text-lg sm:text-xl font-bold text-[#23291E]"
                >
                  Your Booking Bag
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking bag"
                className="w-11 h-11 rounded-lg border border-[#B5C0A8] bg-[#F4F0E6] hover:bg-[#EAE3D2] text-[#23291E] flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 sm:py-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <p className="text-lg font-bold text-[#23291E]">
                    Your Booking Bag Is Empty
                  </p>
                  <p className="text-sm font-medium text-[#424B3A] max-w-xs">
                    Select any custom lighter, stoneware ashtray, mobile purse, or AirPods cover to personalize and reserve a crafting slot.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onExploreCatalog();
                    }}
                    className="px-5 py-2.5 rounded-lg bg-[#647356] hover:bg-[#526045] text-[#F9F6EE] text-sm font-bold transition-colors"
                  >
                    Browse Bespoke Pieces
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#B5C0A8]">
                  {items.map((item) => (
                    <li key={item.cartItemId} className="py-5 first:pt-0 last:pb-0 flex gap-4">
                      <div className="w-24 h-20 rounded-lg overflow-hidden border border-[#B5C0A8] bg-[#EAE3D2] shrink-0">
                        <ProductImage
                          src={item.customization.referenceImageDataUrl || item.product.image}
                          alt={
                            item.customization.referenceImageName
                              ? `Reference image: ${item.customization.referenceImageName}`
                              : item.product.imageAlt
                          }
                          label={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-bold text-[#23291E] leading-snug">
                            {item.product.name}
                          </h3>
                          <span className="text-sm font-bold tabular-nums text-[#23291E] whitespace-nowrap">
                            {formatINR(item.unitPrice * item.quantity)}
                          </span>
                        </div>

                        <div className="text-xs font-semibold text-[#424B3A] space-y-0.5">
                          <p>
                            {item.customization.swatch.name} · {item.customization.hardware.name}
                          </p>
                          <p>
                            {item.customization.fitOption} · {item.customization.motif.name}
                          </p>
                          {item.customization.referenceImageName && (
                            <p className="font-bold text-[#23291E] truncate">
                              Ref: {item.customization.referenceImageName}
                              {item.customization.referenceApplication
                                ? ` · ${item.customization.referenceApplication}`
                                : ''}
                            </p>
                          )}
                          {item.customization.monogram && (
                            <p className="font-bold text-[#23291E]">
                              Monogram: {item.customization.monogram}
                            </p>
                          )}
                          <p className="text-[#556347] font-bold">
                            {item.customization.batch.label} ({item.customization.batch.shipDate})
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <div className="inline-flex items-center rounded-lg border border-[#B5C0A8] bg-[#F4F0E6]">
                            <button
                              type="button"
                              aria-label={`Decrease quantity for ${item.product.name}`}
                              onClick={() => onUpdateQuantity(item.cartItemId, -1)}
                              className="w-11 h-11 sm:w-9 sm:h-9 flex items-center justify-center text-[#23291E] hover:bg-[#EAE3D2] rounded-l-lg transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 text-xs font-bold tabular-nums text-[#23291E]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity for ${item.product.name}`}
                              onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                              className="w-11 h-11 sm:w-9 sm:h-9 flex items-center justify-center text-[#23291E] hover:bg-[#EAE3D2] rounded-r-lg transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartItemId)}
                            className="min-h-[44px] px-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#556347] hover:text-[#23291E] transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Checkout Summary Footer */}
            {items.length > 0 && (
              <div className="px-4 sm:px-6 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] border-t border-[#B5C0A8] bg-[#EAE3D2]/80 space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center justify-between font-bold text-[#424B3A]">
                    <span>Insured Studio Packaging &amp; Shipping</span>
                    <span>Complimentary</span>
                  </div>
                  <div className="flex items-center justify-between text-base font-bold text-[#23291E]">
                    <span>Booking Subtotal</span>
                    <span className="tabular-nums text-lg">{formatINR(subtotal)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onProceedToPayment}
                  className="w-full min-h-[48px] py-3.5 px-6 rounded-lg bg-[#647356] hover:bg-[#526045] active:scale-[0.99] text-[#F9F6EE] text-sm font-bold transition-all duration-200 shadow-[0_10px_24px_-8px_rgba(100,115,86,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23291E]"
                >
                  Proceed to Booking Payment
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
