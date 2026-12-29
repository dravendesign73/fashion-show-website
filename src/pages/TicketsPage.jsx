import { Check } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useFashion } from '../context/FashionContext';

export default function TicketsPage({ onOpenTickets }) {
  const { ticketTiers, eventInfo } = useFashion();
  return (
    <div>
      <PageHeader
        eyebrow={eventInfo.eventDate}
        title="Tickets & Registration"
        subtitle={`Select your pass tier to experience three nights of international couture at ${eventInfo.eventLocation}.`}
        bgImage={eventInfo.ticketsBgImage}
      />

      <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {ticketTiers.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col justify-between border p-8 lg:p-10 ${
                tier.featured
                  ? 'border-[#D5BEA4]/60 bg-[#141210]'
                  : 'border-white/10 bg-[#11100F]'
              }`}
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#D5BEA4]">
                  {tier.name}
                </p>
                <p className="mt-4 font-serif text-5xl font-light text-[#EAD8C3]">
                  {tier.price}
                </p>
                <p className="mt-2 text-sm font-light text-[#929292]">
                  {tier.subtitle}
                </p>

                <ul className="mt-8 space-y-3 border-t border-white/10 pt-6">
                  {tier.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-2.5 text-sm font-light text-[#F3F1ED]/80"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D5BEA4]" />
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onOpenTickets(tier.id)}
                className={`mt-10 w-full rounded-full py-3.5 text-[11px] font-semibold tracking-[0.18em] ${
                  tier.featured
                    ? 'editorial-pill-filled'
                    : 'editorial-pill-outline'
                }`}
              >
                SELECT {tier.name.toUpperCase()}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
