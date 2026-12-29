import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/fashionData';

export default function Navbar({ onOpenTickets }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/10 bg-[#080808]/90 backdrop-blur-md'
            : 'bg-gradient-to-b from-[#080808]/85 via-[#080808]/40 to-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 lg:px-12">
          {/* Logo */}
          <Link
            to="/"
            className="font-display text-[17px] leading-[0.95] tracking-[0.06em] text-[#F3F1ED] transition-opacity hover:opacity-80"
            aria-label="Fashion Week Home"
          >
            <span className="block">FASHION</span>
            <span className="block">WEEK</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.label}
                  to={link.path}
                  className={`relative text-[11px] font-medium tracking-[0.18em] transition-colors ${
                    isActive ? 'text-[#D5BEA4]' : 'text-[#F3F1ED]/85 hover:text-[#D5BEA4]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1.5 left-0 right-0 h-[1px] bg-[#D5BEA4]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              to="/tickets"
              className="editorial-pill-filled hidden items-center gap-2 rounded-full px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] sm:inline-flex"
            >
              GET TICKETS
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <button
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#F3F1ED] transition hover:border-[#D5BEA4] hover:text-[#D5BEA4] lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[100] flex flex-col bg-[#080808] px-6 py-6"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="font-display text-lg leading-[0.95] tracking-[0.06em] text-[#F3F1ED]"
              >
                <span className="block">FASHION</span>
                <span className="block">WEEK</span>
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#F3F1ED]"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center gap-5">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.4 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={`font-serif text-4xl font-light tracking-[0.08em] transition hover:text-[#D5BEA4] ${
                      pathname === link.path ? 'text-[#D5BEA4]' : 'text-[#F3F1ED]'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="border-t border-white/10 pt-6">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenTickets('vip');
                }}
                className="editorial-pill-filled flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-xs font-semibold tracking-[0.18em]"
              >
                GET TICKETS
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="mt-4 text-center text-[11px] tracking-[0.2em] text-[#929292]">
                APR 12–14, 2026 · THE GRAND ARENA, DELHI
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
