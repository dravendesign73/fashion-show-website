import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FashionProvider } from './context/FashionContext';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import RegistrationModal from './components/RegistrationModal';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import DesignersPage from './pages/DesignersPage';
import RunwayPage from './pages/RunwayPage';
import SchedulePage from './pages/SchedulePage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import TicketsPage from './pages/TicketsPage';
import AdminPage from './pages/AdminPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AnimatedRoutes({ onOpenTickets }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage onOpenTickets={onOpenTickets} />} />
          <Route path="/about" element={<AboutPage onOpenTickets={onOpenTickets} />} />
          <Route path="/designers" element={<DesignersPage />} />
          <Route path="/runway" element={<RunwayPage onOpenTickets={onOpenTickets} />} />
          <Route path="/schedule" element={<SchedulePage onOpenTickets={onOpenTickets} />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/tickets" element={<TicketsPage onOpenTickets={onOpenTickets} />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<HomePage onOpenTickets={onOpenTickets} />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState('vip');

  const openTickets = (tier = 'vip') => {
    setSelectedTier(tier);
    setTicketModalOpen(true);
  };

  return (
    <FashionProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen bg-[#080808] text-[#F3F1ED]">
          <div className="grain-overlay" aria-hidden="true" />
          <CustomCursor />

          <Navbar onOpenTickets={() => openTickets('vip')} />

          <main>
            <AnimatedRoutes onOpenTickets={openTickets} />
          </main>

          <Footer />

          <RegistrationModal
            open={ticketModalOpen}
            initialTier={selectedTier}
            onClose={() => setTicketModalOpen(false)}
          />
        </div>
      </BrowserRouter>
    </FashionProvider>
  );
}
