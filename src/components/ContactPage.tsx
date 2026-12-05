import { ArrowUpRight, CheckCircle2, Clock, Instagram, Mail, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { ATELIER_IMAGE } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface ContactPageProps {
  onBackToShop: () => void;
}

export function ContactPage({ onBackToShop }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pieceType, setPieceType] = useState('Custom Lighter');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please enter your name, email address, and project notes.');
      return;
    }
    setErrorMsg('');
    const ref = `INQ-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(ref);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
      >
        {/* Left: Studio Details & Workbench Image */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="rounded-2xl bg-[#EAE3D2]/80 border border-[#B5C0A8] p-7 sm:p-8 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-bold tracking-[0.14em] text-[#556347]">
                Private Commissions · Atelier Desk
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#23291E] leading-[1.1]">
                Speak With Our Studio Artisans
              </h1>
              <p className="text-sm sm:text-[15px] font-medium leading-relaxed text-[#424B3A]">
                Commission bespoke wedding gifts, studio editions, custom ceramic glaze pairings, or bulk corporate sets across our four signature product lines.
              </p>
            </div>

            <div className="divide-y divide-[#B5C0A8] text-sm">
              <div className="py-3.5 flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#556347] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-bold text-[#23291E]">Direct Studio Email</p>
                  <p className="font-medium text-[#424B3A]">studio@neematrikaarts.com</p>
                </div>
              </div>
              <div className="py-3.5 flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#556347] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-bold text-[#23291E]">Studio Location</p>
                  <p className="font-medium text-[#424B3A]">
                    Indiranagar Craft Lane, Bengaluru · Worldwide Insured Dispatch
                  </p>
                </div>
              </div>
              <div className="py-3.5 flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#556347] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-bold text-[#23291E]">Consultation Hours</p>
                  <p className="font-medium text-[#424B3A]">
                    Tuesday – Sunday · 10:30 AM to 6:30 PM IST
                  </p>
                </div>
              </div>
              <div className="py-3.5 pb-0 flex items-start gap-3">
                <Instagram className="w-4 h-4 text-[#556347] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-bold text-[#23291E]">Instagram Studio Page</p>
                  <a
                    href="https://www.instagram.com/neematrika.arts?dmpr=MWc0Z2E0bGlvbTR0Zw=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#647356] hover:text-[#23291E] underline underline-offset-4 decoration-[#7D8C6E] transition-colors"
                  >
                    @neematrika.arts
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-[#B5C0A8] bg-[#EAE3D2] aspect-[4/3]">
            <ProductImage
              src={ATELIER_IMAGE.src}
              alt={ATELIER_IMAGE.alt}
              label="Neematrika Arts Studio"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right: Private Commission & Contact Form */}
        <div className="lg:col-span-7 rounded-2xl bg-[#F9F6EE] border border-[#B5C0A8] p-7 sm:p-10 flex flex-col justify-between">
          {submittedRef ? (
            <div className="my-auto py-10 space-y-6">
              <div className="p-6 rounded-xl bg-[#EAE3D2]/80 border border-[#7D8C6E] flex items-start gap-4">
                <CheckCircle2
                  className="w-6 h-6 text-[#556347] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div className="space-y-1.5">
                  <h2 className="text-xl font-bold text-[#23291E]">
                    Commission Inquiry Received ({submittedRef})
                  </h2>
                  <p className="text-sm font-medium text-[#424B3A]">
                    Thank you, {name}. Our lead craftsperson will reply to {email} within one business day with material swatches and timeline options for your {pieceType}.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setMessage('');
                    setPreferredDate('');
                  }}
                  className="px-5 py-3 rounded-lg bg-[#647356] hover:bg-[#526045] text-[#F9F6EE] text-sm font-bold transition-colors"
                >
                  Send Another Inquiry
                </button>
                <button
                  type="button"
                  onClick={onBackToShop}
                  className="px-5 py-3 rounded-lg border border-[#7D8C6E] bg-[#F4F0E6] hover:bg-[#EAE3D2] text-[#23291E] text-sm font-bold transition-colors"
                >
                  Return to Shop &amp; Book
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1.5 pb-4 border-b border-[#B5C0A8]">
                <h2 className="text-xl sm:text-2xl font-bold text-[#23291E]">
                  Book a Bespoke Consultation
                </h2>
                <p className="text-sm font-medium text-[#424B3A]">
                  Share your piece selection, custom artwork concept, or event quantity below.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-sm font-bold text-[#23291E] block">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ananya Sharma"
                    className="w-full min-h-[44px] px-4 py-3 rounded-lg bg-[#F4F0E6] border border-[#B5C0A8] focus:border-[#647356] focus:outline-none text-base sm:text-sm font-bold text-[#23291E] placeholder:text-[#7D8C6E]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-sm font-bold text-[#23291E] block">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ananya@studio.com"
                    className="w-full min-h-[44px] px-4 py-3 rounded-lg bg-[#F4F0E6] border border-[#B5C0A8] focus:border-[#647356] focus:outline-none text-base sm:text-sm font-bold text-[#23291E] placeholder:text-[#7D8C6E]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-piece" className="text-sm font-bold text-[#23291E] block">
                    Piece Category
                  </label>
                  <select
                    id="contact-piece"
                    value={pieceType}
                    onChange={(e) => setPieceType(e.target.value)}
                    className="w-full min-h-[44px] px-4 py-3 rounded-lg bg-[#F4F0E6] border border-[#B5C0A8] focus:border-[#647356] focus:outline-none text-base sm:text-sm font-bold text-[#23291E]"
                  >
                    <option value="Custom Lighter">Custom Lighter</option>
                    <option value="Custom Ashtray">Custom Ashtray</option>
                    <option value="Custom Mobile Purse">Custom Mobile Purse</option>
                    <option value="Custom AirPods Cover">Custom AirPods Cover</option>
                    <option value="Collector Gift Set">Multi-Piece Gift Set</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-date" className="text-sm font-bold text-[#23291E] block">
                    Target Delivery Date (Optional)
                  </label>
                  <input
                    id="contact-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full min-h-[44px] px-4 py-3 rounded-lg bg-[#F4F0E6] border border-[#B5C0A8] focus:border-[#647356] focus:outline-none text-base sm:text-sm font-bold text-[#23291E]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-sm font-bold text-[#23291E] block">
                  Engraving, Color &amp; Commission Brief
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your preferred finish, custom artwork or monogram details, and quantity..."
                  className="w-full px-4 py-3 rounded-lg bg-[#F4F0E6] border border-[#B5C0A8] focus:border-[#647356] focus:outline-none text-base sm:text-sm font-medium text-[#23291E] placeholder:text-[#7D8C6E]"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-bold text-[#7A3B2E]">
                  {errorMsg}
                </p>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-xs font-bold text-[#556347]">
                  Replies within 24 hours · Custom sketch proof included
                </span>
                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-lg bg-[#647356] hover:bg-[#526045] active:scale-[0.98] text-[#F9F6EE] text-sm font-bold whitespace-nowrap transition-all duration-200 shadow-[0_10px_24px_-8px_rgba(100,115,86,0.45)]"
                >
                  Submit Commission Request
                </button>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </main>
  );
}
