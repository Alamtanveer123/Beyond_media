import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, MessageCircle, Instagram } from 'lucide-react';
import { Logo } from './Logo';
import { agencyConfig } from '../../data/agencyData';

interface NavbarProps {
  onOpenConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Work', href: '#work' },
    { name: 'Highlights', href: '#highlights' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Process', href: '#process' },
    { name: 'Team', href: '#team' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#080808]/92 backdrop-blur-xl border-b border-[#222222]/80 shadow-2xl py-3'
            : 'bg-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Required Desktop Layout:
              LEFT: BM Monogram + BEYOND MEDIA 360
              CENTER: Existing navigation links, properly spaced
              RIGHT: "LET'S BUILD" CTA button
          */}
          <div className="flex items-center justify-between gap-4">
            {/* LEFT: BM Monogram + BEYOND MEDIA 360 (Completely Left-Aligned) */}
            <div className="flex items-center shrink-0">
              <Logo size="md" />
            </div>

            {/* CENTER: Existing navigation links, properly spaced */}
            <nav className="hidden lg:flex items-center gap-5 xl:gap-7 justify-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-xs uppercase tracking-widest font-semibold text-neutral-300 hover:text-white transition-colors hover:text-glow-red relative py-1 group whitespace-nowrap"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-red transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* RIGHT: "LET'S BUILD" CTA button (Completely Right-Aligned) */}
            <div className="hidden lg:flex items-center justify-end shrink-0">
              <button
                onClick={onOpenConsultation}
                className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-all shadow-red-glow hover:shadow-red-glow-lg group overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-1.5 whitespace-nowrap">
                  LET'S BUILD
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-red-600 to-amber-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>

            {/* Mobile / Tablet Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-surface border border-surface-border text-neutral-200 hover:text-white focus:outline-none shrink-0"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[62px] sm:top-[68px] left-0 right-0 z-30 bg-[#0c0c0c]/98 border-b border-[#222222] backdrop-blur-2xl px-6 py-6 lg:hidden shadow-2xl overflow-y-auto max-h-[calc(100vh-70px)]"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-semibold text-neutral-200 hover:text-brand-red transition-colors py-2.5 border-b border-[#1b1b1b]"
                >
                  {link.name}
                </a>
              ))}

              <div className="pt-3 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenConsultation();
                  }}
                  className="w-full py-3 rounded-xl bg-brand-red text-white text-sm font-bold tracking-wider uppercase flex items-center justify-center gap-2 shadow-red-glow"
                >
                  LET'S BUILD
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <a
                    href={`https://wa.me/${agencyConfig.whatsappNumber}?text=${encodeURIComponent("Hello Beyond Media 360, I'd like to discuss a project.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 rounded-xl bg-surface-light border border-surface-border text-neutral-200 text-xs font-semibold flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={agencyConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 rounded-xl bg-surface-light border border-surface-border text-neutral-200 text-xs font-semibold flex items-center justify-center gap-1.5"
                  >
                    <Instagram className="w-3.5 h-3.5 text-brand-red" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
