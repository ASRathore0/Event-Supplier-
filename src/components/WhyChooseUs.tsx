import { motion } from 'framer-motion';
import { Truck, Layers, ShieldCheck, Headphones, MessageSquareText } from 'lucide-react';

interface Advantage {
  index: string;
  title: string;
  description: string;
  icon: typeof Truck;
}

const ADVANTAGES: Advantage[] = [
  {
    index: '01',
    title: 'Pan India Delivery',
    description:
      'Safe packing and reliable transport dispatch from Nagpur to event organisers, decorators, and rental partners across India.',
    icon: Truck,
  },
  {
    index: '02',
    title: 'Wide Range of Event Products',
    description:
      'Foam machines, bubble machines, mascot costumes, SFX machines, and DJ lighting—all sourced from one trusted supplier.',
    icon: Layers,
  },
  {
    index: '03',
    title: 'Professional Equipment',
    description:
      'Event-ready machines and costumes suited for weddings, haldi/sangeet functions, birthday parties, and stage shows.',
    icon: ShieldCheck,
  },
  {
    index: '04',
    title: 'Customer Assistance',
    description:
      'Practical guidance from our team to help you pick the right machine, mascot, or lighting setup for your event.',
    icon: Headphones,
  },
  {
    index: '05',
    title: 'Direct Product Enquiries',
    description:
      'Call or WhatsApp our Nagpur team directly with no middlemen, ensuring fast responses and smooth order coordination.',
    icon: MessageSquareText,
  },
];

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="relative border-t border-[#272730] bg-[#141418] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 lg:mb-16">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4B475] mb-3">
              Why Choose Asha Events India
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F5F2EB] leading-[1.08]">
              Dependable event supply with direct support across India.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#A3A098] leading-relaxed">
              Whether you run a wedding decor business, tent house, DJ setup, or event management
              company, we make it simple to source the right equipment on time.
            </p>
          </div>
        </div>

        {/* 5-Column / Asymmetric Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#272730]">
          {ADVANTAGES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group relative border-r border-b border-[#272730] bg-[#0B0B0D]/60 p-6 sm:p-7 transition-colors duration-300 hover:bg-[#19191F]"
              >
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-xs text-[#8F7748] tracking-widest">
                    {item.index}
                  </span>
                  <Icon
                    className="h-5 w-5 text-[#D4B475] stroke-[1.5] transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#F5F2EB] mb-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A3A098] leading-relaxed">
                  {item.description}
                </p>
                <span className="mt-6 block h-px w-8 bg-[#272730] transition-all duration-300 group-hover:w-14 group-hover:bg-[#D4B475]" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
