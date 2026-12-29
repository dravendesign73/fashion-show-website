import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useFashion } from '../context/FashionContext';

export default function SchedulePage({ onOpenTickets }) {
  const { scheduleDays, eventInfo } = useFashion();
  const [selectedDay, setSelectedDay] = useState('ALL');

  const daysToShow =
    selectedDay === 'ALL'
      ? scheduleDays
      : scheduleDays.filter((d) => d.date === selectedDay);

  return (
    <div>
      <PageHeader
        eyebrow={eventInfo.eventDate}
        title="Event Schedule"
        subtitle="Three days of opening ceremonies, designer showcases, editorial panels, and the grand finale."
        bgImage={eventInfo.heroImage}
      />

      <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
        {/* Day Tabs */}
        <div className="mb-12 flex flex-wrap items-center gap-3 border-b border-white/10 pb-6">
          <button
            onClick={() => setSelectedDay('ALL')}
            className={`rounded-full px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition ${
              selectedDay === 'ALL'
                ? 'bg-[#D5BEA4] text-[#080808]'
                : 'border border-white/15 text-[#F3F1ED]/75 hover:border-[#D5BEA4]'
            }`}
          >
            All Days
          </button>
          {scheduleDays.map((day) => (
            <button
              key={day.date}
              onClick={() => setSelectedDay(day.date)}
              className={`rounded-full px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition ${
                selectedDay === day.date
                  ? 'bg-[#D5BEA4] text-[#080808]'
                  : 'border border-white/15 text-[#F3F1ED]/75 hover:border-[#D5BEA4]'
              }`}
            >
              {day.date}
            </button>
          ))}
        </div>

        {/* Timeline */}
        <div className="space-y-16">
          {daysToShow.map((day) => (
            <motion.div
              key={day.date}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-[#D5BEA4]" />
                  <span className="text-xs font-semibold tracking-[0.22em] text-[#D5BEA4]">
                    {day.date}, 2026
                  </span>
                </div>
                <h2 className="font-serif text-2xl font-light text-[#EAD8C3] sm:text-3xl">
                  {day.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {day.events.map((ev) => (
                  <div
                    key={ev.time + ev.name}
                    className="flex flex-col justify-between border border-white/10 bg-[#11100F] p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] tracking-[0.18em] text-[#D5BEA4]">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" />
                          {ev.time} IST
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[#929292]">
                          <MapPin className="h-3.5 w-3.5 text-[#D5BEA4]" />
                          {ev.venue}
                        </span>
                      </div>
                      <h3 className="mt-4 font-serif text-2xl font-light text-[#F3F1ED]">
                        {ev.name}
                      </h3>
                      <p className="mt-3 text-sm font-light leading-relaxed text-[#929292]">
                        {ev.detail}
                      </p>
                    </div>

                    <button
                      onClick={() => onOpenTickets('vip')}
                      className="mt-6 w-fit text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D5BEA4] transition hover:text-[#F3F1ED]"
                    >
                      RESERVE SEAT →
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
