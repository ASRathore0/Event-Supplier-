import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppEnquiryUrl } from '../data/business';

export function WhatsAppButton() {
  const whatsappUrl = buildWhatsAppEnquiryUrl(
    'Namaste Asha Events India, I visited your website and would like to enquire about event equipment.'
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9, duration: 0.4 }}
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp with ${BUSINESS_INFO.name}`}
        className="group flex items-center gap-2.5 border border-[#D4B475] bg-[#141418]/95 px-4 py-3 text-[#F5F2EB] shadow-[0_10px_30px_rgba(0,0,0,0.65)] transition-all duration-300 hover:bg-[#D4B475] hover:text-[#0B0B0D]"
      >
        <MessageCircle className="h-5 w-5 text-[#D4B475] transition-colors group-hover:text-[#0B0B0D]" />
        <span className="hidden sm:inline text-xs font-semibold uppercase tracking-[0.16em]">
          WhatsApp Enquiry
        </span>
      </a>
    </motion.div>
  );
}
