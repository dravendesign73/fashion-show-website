import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { useFashion } from '../context/FashionContext';

export default function DesignersSection() {
  const { designers } = useFashion();
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="designers"
      className="border-t border-white/10 bg-[#080808] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <h2 className="font-serif text-[clamp(2.2rem,3.6vw,3.1rem)] font-light uppercase leading-[1.04] tracking-[0.03em] text-[#EAD8C3]">
              Featured
              <span className="block">Designers</span>
            </h2>
            <p className="mt-4 max-w-xs text-sm font-light leading-relaxed text-[#929292]">
              A curated showcase of the world&apos;s finest couture talent.
            </p>
            <button
              onClick={() => setSelected(designers[0])}
              className="group mt-7 inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#D5BEA4] transition hover:text-[#F3F1ED]"
            >
              VIEW ALL DESIGNERS
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>

          {/* Right Editorial Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4">
            {designers.map((designer, idx) => (
              <motion.article
                key={designer.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.08, duration: 0.7 }}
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

                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#D5BEA4]">
                    {designer.collection}
                  </p>
                  <h3 className="mt-1 font-serif text-lg leading-tight text-[#F3F1ED]">
                    {designer.name}
                  </h3>
                  <p className="mt-0.5 text-[11px] tracking-[0.14em] text-[#929292]">
                    {designer.specialty}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Designer Profile Modal */}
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
              transition={{ duration: 0.35 }}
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
                <a
                  href="#schedule"
                  onClick={() => setSelected(null)}
                  className="editorial-pill-outline mt-8 inline-flex w-fit items-center gap-2 rounded-full px-6 py-2.5 text-[11px] font-semibold tracking-[0.18em]"
                >
                  VIEW SHOW SCHEDULE
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
