import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useFashion } from '../context/FashionContext';

export default function AboutSection() {
  const { eventInfo } = useFashion();
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/10 bg-[#0D0C0B]"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        {/* Left Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-h-[380px] overflow-hidden lg:col-span-5 lg:min-h-[480px]"
        >
          <img
            src={eventInfo.aboutImage}
            alt="Editorial couture portrait"
            className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0D0C0B]/80" />
        </motion.div>

        {/* Right Copy */}
        <div className="relative flex items-center px-6 py-16 lg:col-span-7 lg:px-16 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 max-w-xl"
          >
            <div className="flex items-center gap-4 text-[11px] font-medium tracking-[0.24em] text-[#D5BEA4]">
              <span>{eventInfo.aboutEyebrow}</span>
              <span className="h-[1px] w-12 bg-[#D5BEA4]/60" />
            </div>

            <h2 className="mt-5 font-serif text-[clamp(2.3rem,4.5vw,3.9rem)] font-light uppercase leading-[1.02] tracking-[0.03em] text-[#EAD8C3]">
              {eventInfo.aboutTitle}
            </h2>

            <p className="mt-6 text-[15px] font-light leading-relaxed text-[#F3F1ED]/75">
              {eventInfo.aboutDescription}
            </p>

            <Link
              to="/about"
              className="group mt-8 inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#D5BEA4] transition hover:text-[#F3F1ED]"
            >
              DISCOVER MORE
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* Subtle FW Monogram */}
          <div className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 select-none font-display text-[130px] leading-none text-white/[0.04] xl:block">
            <span className="block">F</span>
            <span className="-mt-8 block pl-6">W</span>
          </div>
        </div>
      </div>
    </section>
  );
}
