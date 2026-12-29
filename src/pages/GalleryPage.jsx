import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useFashion } from '../context/FashionContext';

const CATEGORIES = ['All', 'Runway', 'Backstage', 'Editorial', 'Collections'];

export default function GalleryPage() {
  const { galleryItems, eventInfo } = useFashion();
  const [filter, setFilter] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);

  const items =
    filter === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  const prev = () =>
    setActiveIndex((i) => (i === 0 ? items.length - 1 : i - 1));
  const next = () =>
    setActiveIndex((i) => (i === items.length - 1 ? 0 : i + 1));

  return (
    <div>
      <PageHeader
        eyebrow="Visual Archive"
        title="Fashion Gallery"
        subtitle="Runway silhouettes, intimate backstage moments, and editorial portraits from the archive."
        bgImage={eventInfo.runwayImage}
      />

      <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
        {/* Filters */}
        <div className="mb-12 flex flex-wrap items-center gap-3 border-b border-white/10 pb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setFilter(cat);
                setActiveIndex(null);
              }}
              className={`rounded-full px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition ${
                filter === cat
                  ? 'bg-[#D5BEA4] text-[#080808]'
                  : 'border border-white/15 text-[#F3F1ED]/75 hover:border-[#D5BEA4]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-style Grid */}
        <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {items.map((item, idx) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
              onClick={() => setActiveIndex(idx)}
              className="group relative block w-full break-inside-avoid overflow-hidden border border-white/10 bg-[#11100F] text-left"
            >
              <img
                src={item.image}
                alt={item.title}
                className={`w-full object-cover object-top transition-transform duration-700 group-hover:scale-105 ${
                  item.span === 'tall' ? 'aspect-[3/4]' : 'aspect-[4/4]'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 translate-y-2 p-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#D5BEA4]">
                  {item.category}
                </p>
                <p className="mt-1 font-serif text-xl text-[#F3F1ED]">
                  {item.title}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[115] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden border border-white/15 bg-[#11100F]"
            >
              <button
                onClick={() => setActiveIndex(null)}
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/70 text-[#F3F1ED] transition hover:border-[#D5BEA4]"
                aria-label="Close lightbox"
              >
                <X className="h-4 w-4" />
              </button>

              <button
                onClick={prev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-[#F3F1ED] transition hover:border-[#D5BEA4]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                onClick={next}
                aria-label="Next image"
                className="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-[#F3F1ED] transition hover:border-[#D5BEA4]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[75vh] w-full object-cover"
              />
              <div className="flex items-center justify-between px-6 py-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#D5BEA4]">
                    {activeItem.category}
                  </p>
                  <p className="mt-1 font-serif text-xl text-[#F3F1ED]">
                    {activeItem.title}
                  </p>
                </div>
                <span className="text-[11px] tracking-[0.16em] text-[#929292]">
                  {activeIndex + 1} / {items.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
