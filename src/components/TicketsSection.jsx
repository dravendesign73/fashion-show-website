import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useFashion } from '../context/FashionContext';

export default function TicketsSection({ onSelectTicket }) {
  const { ticketTiers, eventInfo } = useFashion();
  return (
    <section
      id="tickets"
      className="relative overflow-hidden border-t border-white/10 bg-[#0F0D0B]"
    >
      {/* Subtle Fabric Background */}
      <div className="absolute inset-0">
        <img
          src={eventInfo.ticketsBgImage}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-20 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#0F0D0B]/85 to-[#080808]/95" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Heading */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-[clamp(2rem,3.2vw,2.75rem)] font-light uppercase leading-[1.06] tracking-[0.03em] text-[#EAD8C3]">
              Tickets &amp;
              <span className="block">Registration</span>
            </h2>
            <p className="mt-3 text-sm font-light text-[#F3F1ED]/70">
              Be a part of the fashion revolution.
            </p>
          </div>

          {/* Pricing Columns */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-6 lg:border-x lg:border-white/10 lg:px-8">
            {ticketTiers.map((tier) => (
              <motion.button
                key={tier.id}
                whileHover={{ y: -2 }}
                onClick={() => onSelectTicket(tier.id)}
                className="group flex flex-col items-start text-left transition"
              >
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#F3F1ED]/75 transition group-hover:text-[#D5BEA4]">
                  {tier.name}
                </span>
                <span className="mt-2 font-serif text-3xl font-light text-[#EAD8C3] sm:text-4xl">
                  {tier.price}
                </span>
                <span className="mt-1.5 text-xs font-light text-[#929292]">
                  {tier.subtitle}
                </span>
              </motion.button>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col gap-3 lg:col-span-3 lg:items-end">
            <button
              onClick={() => onSelectTicket('vip')}
              className="editorial-pill-filled inline-flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[11px] font-semibold tracking-[0.16em] lg:w-56"
            >
              BOOK YOUR TICKET
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => onSelectTicket('general')}
              className="editorial-pill-outline inline-flex w-full items-center justify-center rounded-full px-7 py-3.5 text-[11px] font-semibold tracking-[0.16em] lg:w-56"
            >
              REGISTER NOW
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
