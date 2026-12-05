import { motion } from 'framer-motion';
import { Phone, MessageCircle, Navigation, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export function Contact() {
  return (
    <section
      id="contact"
      className="relative border-t border-[#272730] bg-[#141418] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Contact Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col justify-between border border-[#272730] bg-[#0B0B0D] p-6 sm:p-8 lg:p-10"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4B475] mb-3">
                Shop &amp; Contact Details
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F2EB]">
                {BUSINESS_INFO.shortName}
              </h2>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-[#A3A098]">
                {BUSINESS_INFO.location}
              </p>

              {/* Address */}
              <div className="mt-8 border-t border-[#272730] pt-6">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#D4B475] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8F7748] mb-1.5">
                      Address
                    </p>
                    <address className="not-italic text-sm sm:text-base text-[#D8D4CB] leading-relaxed">
                      {BUSINESS_INFO.address}
                    </address>
                  </div>
                </div>
              </div>

              {/* Phone Numbers */}
              <div className="mt-6 border-t border-[#272730] pt-6">
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#D4B475] shrink-0 mt-0.5" />
                  <div className="w-full">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8F7748] mb-2">
                      Phone
                    </p>
                    <ul className="space-y-1.5">
                      {BUSINESS_INFO.phones.map((phone) => (
                        <li key={phone.display}>
                          <a
                            href={phone.telHref}
                            className="inline-flex items-center gap-2 font-mono text-base text-[#F5F2EB] transition-colors hover:text-[#D4B475]"
                          >
                            <span>{phone.display}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 pt-6 border-t border-[#272730] grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-2.5">
              <a
                href={BUSINESS_INFO.phones[0].telHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#D4B475] bg-[#D4B475] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0D] transition-colors hover:bg-[#E6CC98]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call Now</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappDirectMessageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#D4B475]/60 bg-[#141418] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#D4B475] transition-colors hover:bg-[#D4B475] hover:text-[#0B0B0D]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={BUSINESS_INFO.googleMapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#272730] bg-[#141418] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F2EB] transition-colors hover:border-[#D4B475] hover:text-[#D4B475]"
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>Get Directions</span>
              </a>
            </div>
          </motion.div>

          {/* Google Maps Embed */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 border border-[#272730] bg-[#0B0B0D] p-2 sm:p-3 flex flex-col"
          >
            <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] w-full overflow-hidden bg-[#19191F]">
              <iframe
                title="Asha Events India Location Map — Lashkari Bagh, Nagpur"
                src={BUSINESS_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full min-h-[340px] sm:min-h-[420px] border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180 opacity-90"
                allowFullScreen
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-3 pb-1 text-[11px] font-mono uppercase tracking-[0.16em] text-[#A3A098]">
              <span>Awle Babu Chowk · Lashkari Bagh</span>
              <a
                href={BUSINESS_INFO.googleMapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D4B475] hover:underline"
              >
                Open in Google Maps
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
