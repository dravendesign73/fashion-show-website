import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, Youtube, Facebook, Linkedin, Check } from 'lucide-react';
import { NAV_LINKS } from '../data/fashionData';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="border-t border-white/10 bg-[#080808] text-[#F3F1ED]">
      <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          {/* Brand Logo */}
          <Link
            to="/"
            className="font-display text-2xl leading-[0.92] tracking-[0.06em] text-[#EAD8C3]"
          >
            <span className="block">FASHION</span>
            <span className="block">WEEK</span>
          </Link>

          {/* Nav Links */}
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] tracking-[0.14em] text-[#F3F1ED]/75">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                className="transition hover:text-[#D5BEA4]"
              >
                {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
              </Link>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-4 text-[#F3F1ED]/75">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="transition hover:text-[#D5BEA4]">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="transition hover:text-[#D5BEA4]">
              <Youtube className="h-4 w-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="transition hover:text-[#D5BEA4]">
              <Facebook className="h-4 w-4" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:text-[#D5BEA4]">
              <Linkedin className="h-4 w-4" />
            </a>
          </div>

          {/* Newsletter */}
          <div className="w-full max-w-xs">
            <p className="mb-2 text-[11px] tracking-[0.1em] text-[#F3F1ED]/80">
              Subscribe to our newsletter
            </p>
            <form onSubmit={handleSubscribe} className="flex">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubscribed(false);
                }}
                placeholder="Your email address"
                className="w-full border border-white/20 bg-transparent px-3.5 py-2 text-xs text-[#F3F1ED] placeholder:text-[#929292] outline-none transition focus:border-[#D5BEA4]"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="inline-flex h-9 w-10 shrink-0 items-center justify-center bg-[#D5BEA4] text-[#080808] transition hover:bg-[#e5d2bc]"
              >
                {subscribed ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <ArrowUpRight className="h-4 w-4" />
                )}
              </button>
            </form>
            {subscribed && (
              <p className="mt-1.5 text-[10px] tracking-[0.1em] text-[#D5BEA4]">
                Thank you for subscribing.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-[#929292] sm:flex-row">
          <p>© 2026 Fashion Week. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/admin" className="text-[#D5BEA4] transition hover:text-[#F3F1ED]">
              Admin Panel
            </Link>
            <Link to="/contact" className="transition hover:text-[#F3F1ED]">
              Privacy Policy
            </Link>
            <Link to="/contact" className="transition hover:text-[#F3F1ED]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
