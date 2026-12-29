import PageHeader from '../components/PageHeader';
import RunwaySection from '../components/RunwaySection';
import { RUNWAY_IMAGE } from '../data/fashionData';

const PRODUCTION_SPECS = [
  {
    title: 'Monolithic Runway Stage',
    detail: '64-meter obsidian glass catwalk reflecting sculptural lighting arrays.',
  },
  {
    title: 'Live Orchestral Score',
    detail: 'Bespoke acoustic and electronic compositions performed live each evening.',
  },
  {
    title: 'Cinema-Grade Capture',
    detail: 'Multi-camera 4K HDR broadcast capturing every drape, texture, and silhouette.',
  },
];

export default function RunwayPage({ onOpenTickets }) {
  return (
    <div>
      <PageHeader
        eyebrow="The Experience"
        title="The Art of The Runway."
        subtitle="Atmosphere, architecture, lighting, and couture choreography engineered as a singular sensory performance."
        bgImage={RUNWAY_IMAGE}
      />

      <RunwaySection />

      <section className="border-t border-white/10 bg-[#080808] py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {PRODUCTION_SPECS.map((spec) => (
              <div
                key={spec.title}
                className="border border-white/10 bg-[#11100F] p-8"
              >
                <h3 className="font-serif text-2xl font-light text-[#EAD8C3]">
                  {spec.title}
                </h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-[#929292]">
                  {spec.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex justify-center">
            <button
              onClick={() => onOpenTickets('front-row')}
              className="editorial-pill-filled rounded-full px-8 py-3.5 text-[11px] font-semibold tracking-[0.18em]"
            >
              BOOK FRONT ROW ACCESS
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
