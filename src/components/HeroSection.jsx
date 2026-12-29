import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Calendar, MapPin } from 'lucide-react';
import { useFashion } from '../context/FashionContext';

export default function HeroSection({ onOpenTickets }) {
  const { eventInfo } = useFashion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#080808] pt-24"
    >
      {/* Parallax Cinematic Background */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0"
      >
        <img
          src={eventInfo.heroImage}
          alt="Luxury fashion runway showcase"
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#080808]/60 to-[#080808]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/40" />
      </motion.div>

      {/* Subtle FW Background Monogram */}
      <div className="pointer-events-none absolute right-[6%] top-[18%] z-0 hidden select-none font-display text-[22vw] leading-none text-white/[0.03] lg:block">
        FW
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-16 pt-20 lg:px-12 lg:pb-24">
        <div className="max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[clamp(3.25rem,8vw,6.8rem)] font-light uppercase leading-[0.9] tracking-[0.02em] text-[#EAD8C3]"
          >
            {eventInfo.heroLine1}
            <span className="block pl-[1.1ch] font-light italic text-[#D5BEA4]/95">
              {eventInfo.heroLine2}
            </span>
            <span className="block">{eventInfo.heroLine3}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-6 max-w-md text-[15px] font-light leading-relaxed tracking-[0.02em] text-[#F3F1ED]/85 sm:text-base"
          >
            {eventInfo.heroSubtitle}
          </motion.p>

          {/* Meta Info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.8 }}
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-medium tracking-[0.18em] text-[#F3F1ED]/90"
          >
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 text-[#D5BEA4]" />
              {eventInfo.eventDate}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[#D5BEA4]" />
              {eventInfo.eventLocation}
            </span>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/runway"
              className="editorial-pill-filled inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[11px] font-semibold tracking-[0.16em]"
            >
              EXPLORE THE SHOW
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              onClick={onOpenTickets}
              className="editorial-pill-outline inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[11px] font-semibold tracking-[0.16em]"
            >
              GET YOUR TICKETS
            </button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.8 }}
          className="mt-14 inline-flex items-center gap-3 text-[10px] tracking-[0.26em] text-[#929292] transition hover:text-[#D5BEA4]"
        >
          <span className="flex h-6 w-4 items-start justify-center rounded-full border border-white/25 pt-1">
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="h-1.5 w-0.5 rounded-full bg-[#D5BEA4]"
            />
          </span>
          SCROLL TO EXPLORE
          <ArrowDown className="h-3 w-3" />
        </motion.a>
      </div>
    </section>
  );
}
