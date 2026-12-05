import { MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import { BookingBagDrawer } from './components/BookingBagDrawer';
import { CatalogSection } from './components/CatalogSection';
import { ContactPage } from './components/ContactPage';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { CustomizerDrawer } from './components/CustomizerDrawer';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PaymentModal } from './components/PaymentModal';
import { ReferenceCustomSection } from './components/ReferenceCustomSection';
import { CATALOG_PRODUCTS } from './data/catalog';
import {
  ActivePage,
  ConfirmedBooking,
  CustomizationSelection,
  CustomizedCartItem,
  FilterCategory,
  MaterialSwatch,
  Product,
} from './types';

const STORAGE_KEY = 'neematrika_booking_bag_v2';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('shop');
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All Pieces');
  const [customizerTarget, setCustomizerTarget] = useState<{
    product: Product;
    initialSwatch?: MaterialSwatch;
  } | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  const [bagItems, setBagItems] = useState<CustomizedCartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [bagItems]);

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleNavigate = (page: ActivePage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreCatalog = (category?: FilterCategory) => {
    setActivePage('shop');
    if (category) {
      setActiveCategory(category);
    }
    requestAnimationFrame(() => {
      const el = document.getElementById('catalog-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleAddToBag = (
    product: Product,
    customization: CustomizationSelection,
    unitPrice: number
  ) => {
    const signature = [
      product.id,
      customization.swatch.id,
      customization.hardware.id,
      customization.fitOption,
      customization.motif.id,
      customization.batch.id,
      customization.monogram,
      customization.notes,
      customization.referenceImageName ?? '',
      customization.referenceApplication ?? '',
    ].join('|');

    setBagItems((prev) => {
      const existing = prev.find((item) => item.cartItemId === signature);
      if (existing) {
        return prev.map((item) =>
          item.cartItemId === signature
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          cartItemId: signature,
          product,
          customization,
          unitPrice,
          quantity: 1,
        },
      ];
    });

    setCustomizerTarget(null);
    setIsBagOpen(true);
  };

  const handleUpdateQuantity = (cartItemId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setBagItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleConfirmBooking = (_booking: ConfirmedBooking) => {
    setBagItems([]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F4F0E6] text-[#23291E]">
        <Navbar
          activePage={activePage}
          onNavigate={handleNavigate}
          bagCount={bagCount}
          onOpenBag={() => setIsBagOpen(true)}
        />

        <div className="flex-1">
          {activePage === 'shop' ? (
            <main>
              <HeroSection
                onExploreCatalog={handleExploreCatalog}
                onGoToContact={() => handleNavigate('contact')}
              />
              <CatalogSection
                products={CATALOG_PRODUCTS}
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
                onOpenCustomizer={(product, initialSwatch) =>
                  setCustomizerTarget({ product, initialSwatch })
                }
              />
              <ReferenceCustomSection onAddCustomReferenceToBag={handleAddToBag} />
              <CraftsmanshipSection />
            </main>
          ) : (
            <ContactPage onBackToShop={() => handleNavigate('shop')} />
          )}
        </div>

        <Footer
          onNavigate={handleNavigate}
          onOpenBag={() => setIsBagOpen(true)}
        />

        <CustomizerDrawer
          product={customizerTarget?.product ?? null}
          initialSwatch={customizerTarget?.initialSwatch}
          onClose={() => setCustomizerTarget(null)}
          onAddToBag={handleAddToBag}
        />

        <BookingBagDrawer
          isOpen={isBagOpen}
          items={bagItems}
          onClose={() => setIsBagOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onProceedToPayment={() => {
            setIsBagOpen(false);
            setIsPaymentOpen(true);
          }}
          onExploreCatalog={() => handleExploreCatalog('All Pieces')}
        />

        <PaymentModal
          isOpen={isPaymentOpen}
          items={bagItems}
          onClose={() => setIsPaymentOpen(false)}
          onConfirmBooking={handleConfirmBooking}
        />
      </div>
    </MotionConfig>
  );
}
