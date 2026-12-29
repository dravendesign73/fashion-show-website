import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, X } from 'lucide-react';
import { useFashion } from '../context/FashionContext';

export default function RunwaySection() {
  const { eventInfo } = useFashion();
  const [filmOpen, setFilmOpen] = useState(false);

  return (
    <section
      id="runway"
      className="relative overflow-hidden border-t border-white/10 bg-[#0A0908]"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        {/* Cinematic Runway Visual */}
        <div className="relative min-h-[340px] overflow-hidden lg:col-span-7 lg:min-h-[430px]">
          <img
            src={eventInfo.runwayImage}
            alt="The Art of the Runway show"
            className="h-full w-full object-cover object-center transition-transform duration-1000 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/40 via-transparent to-[#0A0908]/95" />

          {/* Play Highlights Button */}
          <button
            onClick={() => setFilmOpen(true)}
            aria-label="Watch runway highlights"
            className="group absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/55 bg-black/45 text-[#F3F1ED] backdrop-blur-sm transition duration-300 hover:scale-110 hover:border-[#D5BEA4] hover:bg-[#D5BEA4] hover:text-[#080808]"
          >
            <Play className="ml-0.5 h-6 w-6 fill-current" />
          </button>
        </div>

        {/* Right Copy */}
        <div className="flex items-center px-6 py-16 lg:col-span-5 lg:px-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="max-w-md"
          >
            <h2 className="font-serif text-[clamp(2.3rem,4.2vw,3.6rem)] font-light uppercase leading-[1.02] tracking-[0.03em] text-[#EAD8C3]">
              {eventInfo.runwayTitle}
            </h2>
            <p className="mt-5 text-[15px] font-light leading-relaxed text-[#F3F1ED]/75">
              {eventInfo.runwayDescription}
            </p>
            <button
              onClick={() => setFilmOpen(true)}
              className="group mt-8 inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#D5BEA4] transition hover:text-[#F3F1ED]"
            >
              WATCH THE HIGHLIGHTS
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Film Presentation Modal */}
      <AnimatePresence>
        {filmOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFilmOpen(false)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden border border-white/15 bg-[#080808]"
            >
              <button
                onClick={() => setFilmOpen(false)}
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/70 text-[#F3F1ED] transition hover:border-[#D5BEA4]"
                aria-label="Close runway film"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-video w-full overflow-hidden">
                <motion.img
                  src={eventInfo.runwayImage}
                  alt="Runway highlights reel"
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[#D5BEA4]">
                      Official Campaign Film · 2026 Edition
                    </p>
                    <h3 className="mt-2 font-serif text-3xl font-light text-[#F3F1ED]">
                      Beyond the Runway — Official Teaser
                    </h3>
                  </div>
                  <span className="rounded-full border border-white/30 px-4 py-1.5 text-[10px] tracking-[0.2em] text-[#F3F1ED]/85">
                    02:45 · 4K HDR
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
