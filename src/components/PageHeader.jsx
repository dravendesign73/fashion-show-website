import { motion } from 'framer-motion';

export default function PageHeader({ eyebrow, title, subtitle, bgImage }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#0A0908] pb-16 pt-36 lg:pb-24 lg:pt-44">
      {bgImage && (
        <div className="absolute inset-0 z-0">
          <img
            src={bgImage}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/90 via-[#080808]/75 to-[#080808]" />
        </div>
      )}

      <div className="pointer-events-none absolute right-[6%] top-20 hidden select-none font-display text-[16vw] leading-none text-white/[0.025] lg:block">
        FW
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.26em] text-[#D5BEA4]">
            <span>{eyebrow}</span>
            <span className="h-[1px] w-12 bg-[#D5BEA4]/60" />
          </div>
          <h1 className="mt-5 font-serif text-[clamp(2.8rem,6vw,5.2rem)] font-light uppercase leading-[0.96] tracking-[0.02em] text-[#EAD8C3]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-6 max-w-xl text-[15px] font-light leading-relaxed text-[#F3F1ED]/75 sm:text-base">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
