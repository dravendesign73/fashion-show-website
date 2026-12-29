import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { useFashion } from '../context/FashionContext';

const CATEGORIES = ['All', 'Couture', 'Bridal', 'Heritage', 'Avant-Garde'];

export default function DesignersPage() {
  const { designers, eventInfo } = useFashion();
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const visibleDesigners =
    filter === 'All'
      ? designers
      : designers.filter((d) => d.specialty === filter);

  return (
    <div>
      <PageHeader
        eyebrow="Curated Roster"
        title="Featured Designers"
        subtitle="Meet the visionary ateliers and couture houses presenting their Autumn/Winter 2026 collections."
        bgImage={eventInfo.heroImage}
      />

      <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
        {/* Filter Bar */}
        <div className="mb-12 flex flex-wrap items-center gap-3 border-b border-white/10 pb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition ${
                filter === cat
                  ? 'bg-[#D5BEA4] text-[#080808]'
                  : 'border border-white/15 text-[#F3F1ED]/75 hover:border-[#D5BEA4] hover:text-[#D5BEA4]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleDesigners.map((designer, idx) => (
            <motion.article
              key={designer.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06, duration: 0.5 }}
              onClick={() => setSelected(designer)}
              className="group relative cursor-pointer overflow-hidden border border-white/10 bg-[#11100F]"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={designer.image}
                  alt={designer.name}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/25 to-transparent" />
              </div>

              <div className="p-5">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#D5BEA4]">
                  {designer.collection}
                </p>
                <h2 className="mt-1.5 font-serif text-xl text-[#F3F1ED]">
                  {designer.name}
                </h2>
                <p className="mt-1 text-xs tracking-[0.14em] text-[#929292]">
                  {designer.specialty} · {designer.showTime}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Designer Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden border border-white/15 bg-[#11100F] md:grid-cols-2"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-[#F3F1ED] transition hover:border-[#D5BEA4]"
                aria-label="Close designer profile"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="aspect-[4/5] w-full overflow-hidden md:aspect-auto">
                <img
                  src={selected.image}
                  alt={selected.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex flex-col justify-center p-8 lg:p-10">
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#D5BEA4]">
                  {selected.specialty} · {selected.showTime}
                </p>
                <h3 className="mt-3 font-serif text-3xl font-light text-[#EAD8C3]">
                  {selected.name}
                </h3>
                <p className="mt-2 font-serif text-lg italic text-[#F3F1ED]/80">
                  &ldquo;{selected.collection}&rdquo;
                </p>
                <p className="mt-5 text-sm font-light leading-relaxed text-[#F3F1ED]/75">
                  {selected.bio}
                </p>
                <Link
                  to="/schedule"
                  onClick={() => setSelected(null)}
                  className="editorial-pill-outline mt-8 inline-flex w-fit items-center gap-2 rounded-full px-6 py-2.5 text-[11px] font-semibold tracking-[0.18em]"
                >
                  VIEW SHOW SCHEDULE
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
