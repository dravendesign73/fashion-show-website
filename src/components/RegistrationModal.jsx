import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useFashion } from '../context/FashionContext';

export default function RegistrationModal({ open, initialTier, onClose }) {
  const { ticketTiers, addBooking, eventInfo } = useFashion();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    tier: initialTier || 'vip',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setForm((prev) => ({ ...prev, tier: initialTier || prev.tier }));
      setError('');
      setSubmitted(false);
    }
  }, [open, initialTier]);

  const selectedTier = ticketTiers.find((t) => t.id === form.tier) || ticketTiers[1] || ticketTiers[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setError('Please complete all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    addBooking({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      tierId: selectedTier.id,
      tierName: selectedTier.name,
      price: selectedTier.price,
    });
    setError('');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg border border-white/15 bg-[#11100F] p-8 sm:p-10"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-[#F3F1ED] transition hover:border-[#D5BEA4]"
              aria-label="Close registration"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#D5BEA4] text-[#080808]">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-serif text-3xl font-light text-[#EAD8C3]">
                  Reservation Confirmed
                </h3>
                <p className="mt-3 text-sm font-light text-[#F3F1ED]/75">
                  Thank you, {form.name}. Your{' '}
                  <span className="text-[#D5BEA4]">{selectedTier.name}</span> pass
                  ({selectedTier.price}) has been reserved. A confirmation has been
                  sent to {form.email}.
                </p>
                <button
                  onClick={onClose}
                  className="editorial-pill-outline mt-8 rounded-full px-8 py-3 text-[11px] font-semibold tracking-[0.18em]"
                >
                  CLOSE
                </button>
              </div>
            ) : (
              <>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#D5BEA4]">
                  {eventInfo.eventDate} · {eventInfo.eventLocation}
                </p>
                <h3 className="mt-2 font-serif text-3xl font-light text-[#EAD8C3]">
                  Reserve Your Pass
                </h3>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-[#929292]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Aarav Mehta"
                      className="w-full border border-white/15 bg-[#080808] px-4 py-3 text-sm text-[#F3F1ED] outline-none transition focus:border-[#D5BEA4]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-[#929292]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="aarav@atelier.com"
                      className="w-full border border-white/15 bg-[#080808] px-4 py-3 text-sm text-[#F3F1ED] outline-none transition focus:border-[#D5BEA4]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-[#929292]">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full border border-white/15 bg-[#080808] px-4 py-3 text-sm text-[#F3F1ED] outline-none transition focus:border-[#D5BEA4]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-[#929292]">
                      Ticket Category
                    </label>
                    <select
                      value={form.tier}
                      onChange={(e) => setForm({ ...form, tier: e.target.value })}
                      className="w-full border border-white/15 bg-[#080808] px-4 py-3 text-sm text-[#F3F1ED] outline-none transition focus:border-[#D5BEA4]"
                    >
                      {ticketTiers.map((t) => (
                        <option key={t.id} value={t.id} className="bg-[#080808]">
                          {t.name} — {t.price}
                        </option>
                      ))}
                    </select>
                  </div>

                  {error && (
                    <p className="text-xs text-[#e3a08d]">{error}</p>
                  )}

                  <button
                    type="submit"
                    className="editorial-pill-filled mt-2 w-full rounded-full py-3.5 text-[11px] font-semibold tracking-[0.18em]"
                  >
                    CONFIRM RESERVATION · {selectedTier.price}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
