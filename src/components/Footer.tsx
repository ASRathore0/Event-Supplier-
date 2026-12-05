import { MessageCircle, Phone, MapPin } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { BUSINESS_INFO } from '../data/business';
import { PRODUCT_CATEGORIES } from '../data/categories';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Featured Products', href: '#products' },
  { label: 'Product Categories', href: '#categories' },
  { label: 'About Asha Events', href: '#about' },
  { label: 'Event Gallery', href: '#gallery' },
  { label: 'Enquiry Form', href: '#enquiry' },
  { label: 'Contact & Map', href: '#contact' },
];

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-[#272730] bg-[#0B0B0D] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#272730]">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center border border-[#D4B475]/60 bg-[#141418]">
                <span className="font-display text-xl font-semibold text-[#D4B475]">A</span>
              </div>
              <div>
                <p className="font-display text-xl font-semibold tracking-[0.14em] text-[#F5F2EB] leading-none">
                  ASHA EVENTS INDIA
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#D4B475]">
                  Nagpur · Pan India Delivery
                </p>
              </div>
            </a>

            <p className="mt-5 text-sm text-[#A3A098] leading-relaxed max-w-sm">
              Trusted Nagpur-based supplier of event equipment, foam &amp; bubble machines,
              mascot costumes, special effects, and DJ stage lighting with Pan India delivery.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Asha Events India Instagram"
                className="inline-flex items-center gap-2 border border-[#272730] bg-[#141418] px-3.5 py-2 text-xs text-[#F5F2EB] transition-colors hover:border-[#D4B475] hover:text-[#D4B475]"
              >
                <InstagramIcon className="h-4 w-4 text-[#D4B475]" />
                <span>{BUSINESS_INFO.instagramHandle}</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappDirectMessageUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Asha Events India WhatsApp"
                className="inline-flex items-center gap-2 border border-[#272730] bg-[#141418] px-3.5 py-2 text-xs text-[#F5F2EB] transition-colors hover:border-[#D4B475] hover:text-[#D4B475]"
              >
                <MessageCircle className="h-4 w-4 text-[#D4B475]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4B475] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#A3A098] transition-colors hover:text-[#F5F2EB]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4B475] mb-4">
              Categories
            </h3>
            <ul className="space-y-2.5">
              {PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#categories"
                    className="text-sm text-[#A3A098] transition-colors hover:text-[#F5F2EB]"
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4B475] mb-4">
              Contact &amp; Address
            </h3>

            <div className="space-y-4 text-sm text-[#A3A098]">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#D4B475] shrink-0 mt-1" />
                <address className="not-italic leading-relaxed">
                  {BUSINESS_INFO.address}
                </address>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#D4B475] shrink-0 mt-1" />
                <div className="flex flex-col space-y-1 font-mono text-xs">
                  {BUSINESS_INFO.phones.map((phone) => (
                    <a
                      key={phone.display}
                      href={phone.telHref}
                      className="text-[#F5F2EB] hover:text-[#D4B475] transition-colors"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#706D66]">
          <p>
            &copy; {CURRENT_YEAR} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em]">
            Nagpur, Maharashtra · Pan India Event Equipment Supply
          </p>
        </div>
      </div>
    </footer>
  );
}
