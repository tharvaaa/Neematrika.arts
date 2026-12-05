import { CheckCircle2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { formatINR } from '../data/catalog';
import { ConfirmedBooking, CustomizedCartItem, PaymentMethod } from '../types';

interface PaymentModalProps {
  isOpen: boolean;
  items: CustomizedCartItem[];
  onClose: () => void;
  onConfirmBooking: (booking: ConfirmedBooking) => void;
}

export function PaymentModal({
  isOpen,
  items,
  onClose,
  onConfirmBooking,
}: PaymentModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [cityPostal, setCityPostal] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedReceipt, setConfirmedReceipt] = useState<ConfirmedBooking | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg('');
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const totalAmount = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const amountDueNow =
    paymentMethod === 'deposit'
      ? Math.ceil(totalAmount * 0.5)
      : paymentMethod === 'cod'
      ? 0
      : totalAmount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !email.trim() || !phone.trim() || !address.trim() || !cityPostal.trim()) {
      setErrorMsg('Please complete your full name, email, phone, and delivery address.');
      return;
    }
    if (paymentMethod === 'card') {
      const digits = cardNumber.replace(/\s+/g, '');
      if (digits.length < 12 || !cardExpiry.trim() || cardCvc.trim().length < 3) {
        setErrorMsg('Please enter valid card details or choose 50% Studio Deposit / Cash on Delivery.');
        return;
      }
    }

    setErrorMsg('');
    const refNumber = `NMA-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const receipt: ConfirmedBooking = {
      referenceId: refNumber,
      customerName: customerName.trim(),
      email: email.trim(),
      addressSummary: `${address.trim()}, ${cityPostal.trim()}`,
      paymentMethod,
      totalAmount,
      amountDueNow,
      items: [...items],
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    setConfirmedReceipt(receipt);
    onConfirmBooking(receipt);
  };

  const handleDone = () => {
    setConfirmedReceipt(null);
    setCustomerName('');
    setEmail('');
    setPhone('');
    setAddress('');
    setCityPostal('');
    setCardNumber('');
    setCardExpiry('');
    setCardCvc('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="payment-modal-title"
        >
          {/* Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={confirmedReceipt ? handleDone : onClose}
            className="fixed inset-0 bg-[#23291E]/50 backdrop-blur-xs"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 20 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl max-h-[92dvh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-[#F9F6EE] border border-[#B5C0A8] shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 px-4 sm:px-6 py-4 sm:py-5 bg-[#EAE3D2] border-b border-[#B5C0A8] flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#556347]">
                  Neematrika Arts · Bespoke Checkout
                </p>
                <h2
                  id="payment-modal-title"
                  className="text-base sm:text-xl font-bold text-[#23291E]"
                >
                  {confirmedReceipt ? 'Studio Booking Confirmed' : 'Complete Your Custom Booking'}
                </h2>
              </div>
              <button
                type="button"
                onClick={confirmedReceipt ? handleDone : onClose}
                aria-label="Close payment modal"
                className="w-11 h-11 rounded-lg border border-[#B5C0A8] bg-[#F4F0E6] hover:bg-[#EAE3D2] text-[#23291E] flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {confirmedReceipt ? (
              <div className="p-6 sm:p-8 space-y-6">
                <div className="p-5 rounded-xl bg-[#EAE3D2]/80 border border-[#7D8C6E] flex items-start gap-4">
                  <CheckCircle2
                    className="w-6 h-6 text-[#556347] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-[#23291E]">
                      Booking Reference #{confirmedReceipt.referenceId} Confirmed
                    </p>
                    <p className="text-xs font-medium text-[#424B3A]">
                      Thank you, {confirmedReceipt.customerName}. A studio blueprint and dispatch schedule have been prepared for {confirmedReceipt.email}.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#B5C0A8] bg-[#F4F0E6] p-5 space-y-3">
                  <h3 className="text-sm font-bold text-[#23291E]">Reserved Pieces</h3>
                  <ul className="divide-y divide-[#B5C0A8]/70 text-xs">
                    {confirmedReceipt.items.map((item) => (
                      <li
                        key={item.cartItemId}
                        className="py-2.5 flex items-center justify-between gap-4"
                      >
                        <div>
                          <p className="font-bold text-[#23291E]">
                            {item.quantity} × {item.product.name}
                          </p>
                          <p className="font-medium text-[#424B3A]">
                            {item.customization.swatch.name} · {item.customization.hardware.name}
                            {item.customization.monogram
                              ? ` · Mark "${item.customization.monogram}"`
                              : ''}
                          </p>
                        </div>
                        <span className="font-bold tabular-nums text-[#23291E]">
                          {formatINR(item.unitPrice * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-3 border-t border-[#B5C0A8] flex items-center justify-between text-sm font-bold text-[#23291E]">
                    <span>
                      {confirmedReceipt.paymentMethod === 'cod'
                        ? 'Payable on Delivery'
                        : confirmedReceipt.paymentMethod === 'deposit'
                        ? '50% Deposit Reserved Now'
                        : 'Total Paid'}
                    </span>
                    <span className="tabular-nums">
                      {formatINR(
                        confirmedReceipt.paymentMethod === 'cod'
                          ? confirmedReceipt.totalAmount
                          : confirmedReceipt.amountDueNow
                      )}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleDone}
                  className="w-full py-3.5 rounded-lg bg-[#647356] hover:bg-[#526045] text-[#F9F6EE] text-sm font-bold transition-colors"
                >
                  Return to Studio
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-4 sm:p-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-6">
                {/* Summary Strip */}
                <div className="p-4 rounded-xl bg-[#EAE3D2]/75 border border-[#B5C0A8] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm font-bold text-[#23291E]">
                    {items.reduce((s, i) => s + i.quantity, 0)} Custom Piece(s) · Complimentary Insured Delivery
                  </span>
                  <span className="text-lg font-bold tabular-nums text-[#23291E]">
                    Total {formatINR(totalAmount)}
                  </span>
                </div>

                {/* Delivery & Client Information */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-[#23291E]">
                    1. Client &amp; Delivery Details
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label htmlFor="pay-name" className="text-xs font-bold text-[#424B3A] block">
                        Full Name
                      </label>
                      <input
                        id="pay-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Aarav Mehta"
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F4F0E6] border border-[#B5C0A8] focus:border-[#647356] focus:outline-none text-base sm:text-sm font-bold text-[#23291E]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="pay-email" className="text-xs font-bold text-[#424B3A] block">
                        Email Address
                      </label>
                      <input
                        id="pay-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F4F0E6] border border-[#B5C0A8] focus:border-[#647356] focus:outline-none text-base sm:text-sm font-bold text-[#23291E]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="pay-phone" className="text-xs font-bold text-[#424B3A] block">
                        Phone Number
                      </label>
                      <input
                        id="pay-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F4F0E6] border border-[#B5C0A8] focus:border-[#647356] focus:outline-none text-base sm:text-sm font-bold text-[#23291E]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="pay-city" className="text-xs font-bold text-[#424B3A] block">
                        City &amp; Postal Code
                      </label>
                      <input
                        id="pay-city"
                        type="text"
                        value={cityPostal}
                        onChange={(e) => setCityPostal(e.target.value)}
                        placeholder="Bengaluru 560038"
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F4F0E6] border border-[#B5C0A8] focus:border-[#647356] focus:outline-none text-base sm:text-sm font-bold text-[#23291E]"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="pay-address" className="text-xs font-bold text-[#424B3A] block">
                      Street Address
                    </label>
                    <input
                      id="pay-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="14 Indiranagar 100ft Road, Apt 4B"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F4F0E6] border border-[#B5C0A8] focus:border-[#647356] focus:outline-none text-base sm:text-sm font-bold text-[#23291E]"
                    />
                  </div>
                </div>

                {/* Payment Method Kinetic Selector */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-[#23291E]">
                    2. Payment Terms
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1.5 rounded-xl bg-[#EAE3D2] border border-[#B5C0A8]">
                    {[
                      { id: 'card' as const, label: 'Card Payment' },
                      { id: 'deposit' as const, label: '50% Studio Deposit' },
                      { id: 'cod' as const, label: 'Cash on Delivery' },
                    ].map((method) => {
                      const active = paymentMethod === method.id;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setPaymentMethod(method.id)}
                          className={`relative py-2.5 px-3 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                            active ? 'text-[#F9F6EE]' : 'text-[#23291E]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="payment-method-indicator"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-0 rounded-lg bg-[#647356]"
                            />
                          )}
                          <span className="relative z-10">{method.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-1">
                      <div className="sm:col-span-2 space-y-1">
                        <label htmlFor="card-num" className="text-xs font-bold text-[#424B3A] block">
                          Card Number
                        </label>
                        <input
                          id="card-num"
                          type="text"
                          inputMode="numeric"
                          maxLength={19}
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="4532 8910 2231 4412"
                          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F4F0E6] border border-[#B5C0A8] focus:border-[#647356] focus:outline-none text-base sm:text-sm font-bold tabular-nums text-[#23291E]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="card-exp" className="text-xs font-bold text-[#424B3A] block">
                          Expiry
                        </label>
                        <input
                          id="card-exp"
                          type="text"
                          maxLength={5}
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="09/28"
                          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F4F0E6] border border-[#B5C0A8] focus:border-[#647356] focus:outline-none text-base sm:text-sm font-bold tabular-nums text-[#23291E]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="card-cvc" className="text-xs font-bold text-[#424B3A] block">
                          CVC
                        </label>
                        <input
                          id="card-cvc"
                          type="password"
                          maxLength={4}
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value)}
                          placeholder="412"
                          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F4F0E6] border border-[#B5C0A8] focus:border-[#647356] focus:outline-none text-base sm:text-sm font-bold tabular-nums text-[#23291E]"
                        />
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'deposit' && (
                    <div className="p-4 rounded-xl bg-[#F4F0E6] border border-[#B5C0A8] text-xs font-bold text-[#424B3A]">
                      Reserve your crafting batch today with a 50% studio deposit (<span className="tabular-nums text-[#23291E]">{formatINR(amountDueNow)}</span>). The remaining balance is billed upon final engraving photo approval.
                    </div>
                  )}

                  {paymentMethod === 'cod' && (
                    <div className="p-4 rounded-xl bg-[#F4F0E6] border border-[#B5C0A8] text-xs font-bold text-[#424B3A]">
                      Pay the full order total (<span className="tabular-nums text-[#23291E]">{formatINR(totalAmount)}</span>) upon courier delivery. Complimentary shipping applies to all bespoke bookings.
                    </div>
                  )}
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-bold text-[#7A3B2E]">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-lg bg-[#647356] hover:bg-[#526045] active:scale-[0.99] text-[#F9F6EE] text-sm font-bold transition-all duration-200 shadow-[0_10px_24px_-8px_rgba(100,115,86,0.45)]"
                >
                  {paymentMethod === 'cod'
                    ? `Confirm COD Booking (${formatINR(totalAmount)})`
                    : paymentMethod === 'deposit'
                    ? `Confirm & Pay Deposit (${formatINR(amountDueNow)})`
                    : `Confirm & Pay ${formatINR(totalAmount)}`}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
