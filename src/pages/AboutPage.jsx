import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { ABOUT_IMAGE, HERO_IMAGE } from '../data/fashionData';

const PILLARS = [
  {
    number: '01',
    title: 'Artisanal Heritage',
    description:
      'Honoring centuries-old handlooms, zardozi embroidery, and botanical dyeing reinterpreted for the global couture stage.',
  },
  {
    number: '02',
    title: 'Architectural Couture',
    description:
      'Sculptural draping, monolithic silhouettes, and precision tailoring that blur the boundary between garment and sculpture.',
  },
  {
    number: '03',
    title: 'Cultural Dialogue',
    description:
      'Uniting international fashion editors, collectors, photographers, and emerging ateliers under one luminous roof.',
  },
];

export default function AboutPage({ onOpenTickets }) {
  return (
    <div>
      <PageHeader
        eyebrow="About The Show"
        title="Where Fashion Becomes Art."
        subtitle="Three days of couture, architectural silhouettes, and cultural dialogue at The Grand Arena, Delhi."
        bgImage={HERO_IMAGE}
      />

      {/* Editorial Split */}
      <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 py-20 lg:grid-cols-12 lg:px-12 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5"
        >
          <div className="aspect-[4/5] overflow-hidden border border-white/10">
            <img
              src={ABOUT_IMAGE}
              alt="Fashion Week editorial portrait"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex flex-col justify-center lg:col-span-7 lg:pl-10"
        >
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#D5BEA4]">
            The 2026 Manifesto
          </p>
          <h2 className="mt-4 font-serif text-4xl font-light leading-tight text-[#EAD8C3] sm:text-5xl">
            Crafted in Shadow, Illuminated on the Runway.
          </h2>
          <p className="mt-6 text-[15px] font-light leading-relaxed text-[#F3F1ED]/75">
            Born from a desire to elevate South Asian and international couture
            into an immersive artistic medium, Fashion Week 2026 brings together
            visionary fashion houses, avant-garde textile artists, and live
            orchestral compositions.
          </p>
          <p className="mt-4 text-[15px] font-light leading-relaxed text-[#F3F1ED]/75">
            Every collection presented at The Grand Arena is staged as a
            cinematic act—where lighting, sound design, and movement converge to
            tell stories of identity, heritage, and fearless modernity.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 border-y border-white/10 py-6">
            <div>
              <p className="font-serif text-3xl text-[#EAD8C3] sm:text-4xl">24+</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#929292]">
                Design Houses
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl text-[#EAD8C3] sm:text-4xl">03</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#929292]">
                Runway Nights
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl text-[#EAD8C3] sm:text-4xl">180</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#929292]">
                Couture Looks
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/designers"
              className="editorial-pill-filled inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[11px] font-semibold tracking-[0.16em]"
            >
              MEET THE DESIGNERS
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              onClick={() => onOpenTickets('vip')}
              className="editorial-pill-outline inline-flex items-center rounded-full px-7 py-3.5 text-[11px] font-semibold tracking-[0.16em]"
            >
              RESERVE PASSES
            </button>
          </div>
        </motion.div>
      </section>

      {/* Creative Pillars */}
      <section className="border-t border-white/10 bg-[#0D0C0B] py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="border border-white/10 bg-[#11100F] p-8"
              >
                <span className="font-serif text-2xl text-[#D5BEA4]">
                  {pillar.number}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-light text-[#EAD8C3]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-[#929292]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
