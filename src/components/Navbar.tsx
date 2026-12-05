import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

interface NavLink {
  label: string;
  href: string;
  id: string;
}

const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Products', href: '#products', id: 'products' },
  { label: 'Categories', href: '#categories', id: 'categories' },
  { label: 'About Us', href: '#about', id: 'about' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const scrollPosition = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B0B0D]/95 backdrop-blur-md border-b border-[#272730] py-3.5'
            : 'bg-gradient-to-b from-[#0B0B0D]/90 via-[#0B0B0D]/55 to-transparent py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#home"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D4B475]"
            aria-label="Asha Events India Home"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D4B475]/50 bg-[#141418] transition-colors duration-300 group-hover:border-[#D4B475]">
              <span className="font-display text-xl font-semibold tracking-wider text-[#D4B475]">
                A
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-base min-[380px]:text-lg sm:text-xl font-semibold tracking-[0.12em] sm:tracking-[0.14em] text-[#F5F2EB] leading-none">
                ASHA EVENTS
              </span>
              <span className="mt-1 font-mono text-[9px] min-[380px]:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.26em] text-[#D4B475]">
                India · Nagpur
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative py-1 text-xs uppercase tracking-[0.18em] transition-colors duration-200 ${
                    isActive
                      ? 'text-[#D4B475]'
                      : 'text-[#A3A098] hover:text-[#F5F2EB]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#D4B475]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Enquire CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#enquiry"
              className="inline-flex items-center gap-2 border border-[#D4B475] bg-[#D4B475] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0D] transition-all duration-300 hover:bg-[#E6CC98] hover:border-[#E6CC98]"
            >
              <span>Enquire Now</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#272730] bg-[#141418] text-[#F5F2EB] transition-colors hover:border-[#D4B475]/60"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#0B0B0D]/80 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="fixed right-0 top-0 bottom-0 w-full max-w-xs bg-[#0B0B0D] border-l border-[#272730] flex flex-col justify-between p-6 overflow-y-auto"
              aria-label="Mobile navigation"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#272730]">
                  <div>
                    <p className="font-display text-lg font-semibold tracking-[0.14em] text-[#F5F2EB]">
                      ASHA EVENTS INDIA
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D4B475]">
                      Nagpur · Pan India Delivery
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#272730] text-[#F5F2EB] hover:border-[#D4B475]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col">
                  {NAV_LINKS.map((link, idx) => (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={handleLinkClick}
                      className="flex items-center justify-between border-b border-[#272730]/70 py-4 text-sm uppercase tracking-[0.16em] text-[#F5F2EB] transition-colors hover:text-[#D4B475]"
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-xs text-[#706D66]">
                        0{idx + 1}
                      </span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="mt-8 space-y-3 pt-6 border-t border-[#272730]">
                <a
                  href="#enquiry"
                  onClick={handleLinkClick}
                  className="flex w-full items-center justify-center gap-2 bg-[#D4B475] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0D]"
                >
                  <span>Enquire Now</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={BUSINESS_INFO.whatsappDirectMessageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 border border-[#D4B475]/60 bg-[#141418] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4B475]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Us Directly</span>
                </a>

                <div className="pt-3 space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A3A098]">
                    Direct Call Support
                  </p>
                  <div className="grid grid-cols-1 gap-1.5">
                    {BUSINESS_INFO.phones.map((phone) => (
                      <a
                        key={phone.display}
                        href={phone.telHref}
                        className="inline-flex items-center gap-2 text-xs text-[#F5F2EB] hover:text-[#D4B475]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#D4B475]" />
                        <span className="font-mono">{phone.display}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
