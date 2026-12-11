import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeaderProps {
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const whatsappUrl = buildWhatsAppUrl();

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? 'bg-white/96 backdrop-blur-md border-b border-[#202A38]/10 shadow-xs'
          : 'bg-[#091733]/72 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex h-[64px] lg:h-[76px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Official JABU Logo (original proportions preserved) */}
        <motion.a
          href="#home"
          onClick={handleNavClick}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.18 }}
          className="flex shrink-0 items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
          aria-label="JABU Building Materials Trading — Back to top"
        >
          <img
            src={siteConfig.company.logoPath}
            alt={siteConfig.company.logoAlt}
            width={1280}
            height={380}
            referrerPolicy="no-referrer"
            className="h-9 sm:h-10 lg:h-11 w-auto rounded-[3px] object-contain ring-1 ring-black/10"
          />
        </motion.a>

        {/* Zone 2: Single-line Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-7"
        >
          {siteConfig.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`group relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  scrolled
                    ? isActive
                      ? 'text-[#0F234A]'
                      : 'text-[#202A38]/80 hover:text-[#0F234A]'
                    : isActive
                      ? 'text-[#E3C598]'
                      : 'text-white/90 hover:text-white'
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className={`absolute inset-x-0 bottom-0 h-[2px] ${
                      scrolled ? 'bg-[#0F234A]' : 'bg-[#E3C598]'
                    }`}
                  />
                ) : (
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100 ${
                      scrolled ? 'bg-[#0F234A]/60' : 'bg-[#E3C598]/80'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary WhatsApp CTA & Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -1, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className={`hidden sm:inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ${
              scrolled
                ? 'bg-[#0F234A] text-white hover:bg-[#1B3466]'
                : 'bg-[#E3C598] text-[#0F234A] hover:bg-[#d8b783]'
            }`}
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>WhatsApp Enquiry</span>
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-md transition-colors xl:hidden ${
              scrolled || mobileMenuOpen
                ? 'text-[#0F234A] hover:bg-[#F7F8FA]'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#202A38]/10 bg-white px-4 pb-6 pt-3 shadow-lg xl:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              {siteConfig.navigation.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={handleNavClick}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.22 }}
                    className={`flex min-h-[44px] items-center justify-between rounded-md px-3 py-2.5 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F7F8FA] text-[#0F234A] font-semibold'
                        : 'text-[#202A38] hover:bg-[#F7F8FA] hover:text-[#0F234A]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="text-xs font-semibold text-[#C9A66E]">Current</span>
                    )}
                  </motion.a>
                );
              })}

              <div className="mt-3 border-t border-[#202A38]/10 pt-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleNavClick}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#0F234A] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1B3466]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Architectural Scroll Reading Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] origin-left bg-[#E3C598]"
      />
    </header>
  );
};
