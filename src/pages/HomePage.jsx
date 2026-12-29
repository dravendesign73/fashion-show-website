import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import DesignersSection from '../components/DesignersSection';
import RunwaySection from '../components/RunwaySection';
import ScheduleGallerySection from '../components/ScheduleGallerySection';
import TicketsSection from '../components/TicketsSection';

export default function HomePage({ onOpenTickets }) {
  return (
    <>
      <HeroSection onOpenTickets={() => onOpenTickets('vip')} />
      <AboutSection />
      <DesignersSection />
      <RunwaySection />
      <ScheduleGallerySection />
      <TicketsSection onSelectTicket={onOpenTickets} />
    </>
  );
}
