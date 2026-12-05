import { motion } from 'framer-motion';
import { MapPin, Truck, ArrowUpRight } from 'lucide-react';
import showroomImg from '../assets/about-showroom.jpg';
import { BUSINESS_INFO } from '../data/business';

export function About() {
  return (
    <section
      id="about"
      className="relative border-t border-[#272730] bg-[#141418] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="relative border border-[#272730] bg-[#0B0B0D] p-2 sm:p-3">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={showroomImg}
                  alt="Asha Events India equipment showroom and dispatch preparation"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/70 via-transparent to-transparent"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-2 pb-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4B475]">
                  Lashkari Bagh, Nagpur
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A3A098]">
                  Maharashtra — 440017
                </span>
              </div>
            </div>
          </motion.div>

          {/* Editorial Text Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#D4B475] mb-3">
              About Asha Events India
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F5F2EB] leading-[1.08]">
              WE BRING THE MAGIC BEHIND EVERY CELEBRATION.
            </h2>

            <p className="mt-6 text-base sm:text-lg text-[#D8D4CB] leading-relaxed">
              Asha Events India is an event products and equipment supplier based in Nagpur,
              Maharashtra. We provide a range of entertainment products and professional event
              equipment, helping event organizers, businesses and individuals find the products they
              need to create memorable experiences. With pan-India delivery, we aim to make quality
              event products accessible across India.
            </p>

            {/* Key Operational Anchors (Verified Facts Only) */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#272730] pt-8">
              <div className="border border-[#272730] bg-[#0B0B0D]/70 p-4">
                <div className="flex items-center gap-2.5 text-[#D4B475] mb-2">
                  <MapPin className="h-4 w-4" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                    Nagpur Store
                  </span>
                </div>
                <p className="text-sm text-[#F5F2EB] font-medium">
                  {BUSINESS_INFO.location}
                </p>
              </div>

              <div className="border border-[#272730] bg-[#0B0B0D]/70 p-4">
                <div className="flex items-center gap-2.5 text-[#D4B475] mb-2">
                  <Truck className="h-4 w-4" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                    All-India Supply
                  </span>
                </div>
                <p className="text-sm text-[#F5F2EB] font-medium">
                  {BUSINESS_INFO.coverage}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="#enquiry"
                className="inline-flex min-h-[48px] items-center gap-2 border border-[#D4B475]/70 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4B475] transition-colors hover:bg-[#D4B475] hover:text-[#0B0B0D]"
              >
                <span>Enquire About Products</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
