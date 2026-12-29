import { useState } from 'react';
import { Check, Mail, MapPin, Phone } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useFashion } from '../context/FashionContext';

export default function ContactPage() {
  const { eventInfo, addInquiry } = useFashion();
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: 'Press Accreditation',
    message: '',
  });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please complete all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    addInquiry({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject,
      message: form.message.trim(),
    });
    setError('');
    setSent(true);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Concierge & Press"
        title="Contact Us"
        subtitle="For press accreditation, VIP concierge, designer partnerships, and private hospitality inquiries."
        bgImage={eventInfo.ticketsBgImage}
      />

      <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 py-16 lg:grid-cols-12 lg:px-12 lg:py-24">
        {/* Info Column */}
        <div className="space-y-8 lg:col-span-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#D5BEA4]">
              Venue
            </p>
            <h2 className="mt-3 font-serif text-3xl font-light text-[#EAD8C3]">
              {eventInfo.eventLocation}
            </h2>
            <p className="mt-3 flex items-start gap-2.5 text-sm font-light text-[#929292]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D5BEA4]" />
              {eventInfo.contactAddress}
            </p>
          </div>

          <div className="space-y-4 border-t border-white/10 pt-8 text-sm font-light">
            <p className="flex items-center gap-3 text-[#F3F1ED]/85">
              <Mail className="h-4 w-4 text-[#D5BEA4]" />
              {eventInfo.contactEmail}
            </p>
            <p className="flex items-center gap-3 text-[#F3F1ED]/85">
              <Phone className="h-4 w-4 text-[#D5BEA4]" />
              {eventInfo.contactPhone}
            </p>
          </div>

          <div className="border border-white/10 bg-[#11100F] p-6">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#D5BEA4]">
              Press Office Hours
            </p>
            <p className="mt-2 text-sm font-light text-[#F3F1ED]/80">
              Monday – Saturday · 10:00 AM to 7:00 PM IST
            </p>
          </div>
        </div>

        {/* Form Column */}
        <div className="border border-white/10 bg-[#11100F] p-8 sm:p-10 lg:col-span-7">
          {sent ? (
            <div className="py-12 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#D5BEA4] text-[#080808]">
                <Check className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-serif text-3xl font-light text-[#EAD8C3]">
                Inquiry Received
              </h3>
              <p className="mt-3 text-sm font-light text-[#F3F1ED]/75">
                Thank you, {form.name}. Our concierge team will respond to{' '}
                {form.email} within 24 hours.
              </p>
              <button
                onClick={() => {
                  setSent(false);
                  setForm({
                    name: '',
                    email: '',
                    subject: 'Press Accreditation',
                    message: '',
                  });
                }}
                className="editorial-pill-outline mt-8 rounded-full px-7 py-3 text-[11px] font-semibold tracking-[0.18em]"
              >
                SEND ANOTHER MESSAGE
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-[#929292]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Ananya Sharma"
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
                    placeholder="ananya@vogue.in"
                    className="w-full border border-white/15 bg-[#080808] px-4 py-3 text-sm text-[#F3F1ED] outline-none transition focus:border-[#D5BEA4]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-[#929292]">
                  Department
                </label>
                <select
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full border border-white/15 bg-[#080808] px-4 py-3 text-sm text-[#F3F1ED] outline-none transition focus:border-[#D5BEA4]"
                >
                  <option value="Press Accreditation">Press Accreditation</option>
                  <option value="VIP Concierge">VIP Concierge</option>
                  <option value="Designer Partnerships">Designer Partnerships</option>
                  <option value="Sponsorships">Sponsorships</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-[#929292]">
                  Message
                </label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your inquiry..."
                  className="w-full border border-white/15 bg-[#080808] px-4 py-3 text-sm text-[#F3F1ED] outline-none transition focus:border-[#D5BEA4]"
                />
              </div>

              {error && <p className="text-xs text-[#e3a08d]">{error}</p>}

              <button
                type="submit"
                className="editorial-pill-filled rounded-full px-8 py-3.5 text-[11px] font-semibold tracking-[0.18em]"
              >
                SUBMIT INQUIRY
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
