import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { useFashion } from '../context/FashionContext';

export default function ScheduleGallerySection() {
  const { galleryItems, scheduleDays } = useFashion();
  const [activeDay, setActiveDay] = useState(0);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [showFullSchedule, setShowFullSchedule] = useState(false);

  return (
    <section
      id="schedule"
      className="border-t border-white/10 bg-[#080808] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* EVENT SCHEDULE */}
          <div className="grid grid-cols-1 gap-8 border-white/10 lg:col-span-6 lg:grid-cols-12 lg:border-r lg:pr-10">
            <div className="lg:col-span-5">
              <h2 className="font-serif text-[clamp(2rem,3vw,2.6rem)] font-light uppercase leading-[1.06] tracking-[0.03em] text-[#EAD8C3]">
                Event
                <span className="block">Schedule</span>
              </h2>
              <p className="mt-3 text-sm font-light leading-relaxed text-[#929292]">
                Three days. Endless fashion.
              </p>
              <button
                onClick={() => setShowFullSchedule((prev) => !prev)}
                className="group mt-6 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#D5BEA4] transition hover:text-[#F3F1ED]"
              >
                {showFullSchedule ? 'HIDE DETAILS' : 'VIEW FULL SCHEDULE'}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            <div className="relative space-y-7 pl-5 lg:col-span-7">
              <span className="absolute bottom-2 left-[3px] top-2 w-[1px] bg-white/15" />
              {scheduleDays.map((day, idx) => {
                const isSelected = activeDay === idx;
                return (
                  <div key={day.date} className="relative">
                    <button
                      onClick={() => {
                        setActiveDay(idx);
                        setShowFullSchedule(true);
                      }}
                      className="group flex w-full items-start gap-4 text-left"
                    >
                      <span
                        className={`mt-1.5 -ml-[21px] h-2 w-2 shrink-0 rounded-full transition ${
                          isSelected
                            ? 'bg-[#D5BEA4] ring-4 ring-[#D5BEA4]/20'
                            : 'bg-white/40 group-hover:bg-[#D5BEA4]'
                        }`}
                      />
                      <div>
                        <span className="text-[11px] font-semibold tracking-[0.18em] text-[#D5BEA4]">
                          {day.date}
                        </span>
                        <span className="ml-3 text-sm font-light text-[#F3F1ED]/90 transition group-hover:text-[#F3F1ED]">
                          {day.title}
                        </span>
                      </div>
                    </button>

                    <AnimatePresence>
                      {showFullSchedule && isSelected && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 space-y-3 border-l border-[#D5BEA4]/30 pl-4">
                            {day.events.map((ev) => (
                              <div key={ev.time} className="text-xs">
                                <div className="flex items-center gap-2 text-[#D5BEA4]">
                                  <span className="font-medium tracking-[0.14em]">
                                    {ev.time}
                                  </span>
                                  <span className="text-[#929292]">· {ev.venue}</span>
                                </div>
                                <p className="mt-0.5 font-medium text-[#F3F1ED]">
                                  {ev.name}
                                </p>
                                <p className="mt-0.5 font-light text-[#929292]">
                                  {ev.detail}
                                </p>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* FASHION GALLERY */}
          <div id="gallery" className="grid grid-cols-1 gap-8 lg:col-span-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-[clamp(2rem,3vw,2.6rem)] font-light uppercase leading-[1.06] tracking-[0.03em] text-[#EAD8C3]">
                Fashion
                <span className="block">Gallery</span>
              </h2>
              <p className="mt-3 text-sm font-light text-[#929292]">
                Relive the moments.
              </p>
              <button
                onClick={() => setLightboxItem(galleryItems[0])}
                className="group mt-6 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#D5BEA4] transition hover:text-[#F3F1ED]"
              >
                VIEW GALLERY
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 lg:col-span-8">
              {galleryItems.slice(0, 6).map((item) => (
                <button
                  key={item.id}
                  onClick={() => setLightboxItem(item)}
                  className="group relative aspect-[3/4] overflow-hidden border border-white/10 bg-[#11100F]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/35" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[115] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-hidden border border-white/15 bg-[#11100F]"
            >
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/70 text-[#F3F1ED] transition hover:border-[#D5BEA4]"
                aria-label="Close lightbox"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="max-h-[75vh] w-full object-cover"
              />
              <div className="flex items-center justify-between px-6 py-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#D5BEA4]">
                    {lightboxItem.category}
                  </p>
                  <p className="mt-1 font-serif text-xl text-[#F3F1ED]">
                    {lightboxItem.title}
                  </p>
                </div>
                <span className="text-[11px] tracking-[0.16em] text-[#929292]">
                  1 / {galleryItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
