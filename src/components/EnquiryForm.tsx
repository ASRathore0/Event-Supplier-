import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Phone,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppEnquiryUrl } from '../data/business';
import { FEATURED_PRODUCTS } from '../data/products';
import { PRODUCT_CATEGORIES } from '../data/categories';

interface EnquiryFormProps {
  selectedProduct: string;
  onSelectProduct: (productName: string) => void;
}

interface FormState {
  fullName: string;
  mobileNumber: string;
  quantity: string;
  deliveryLocation: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  mobileNumber?: string;
  productInterestedIn?: string;
  deliveryLocation?: string;
}

const PRODUCT_OPTIONS = [
  ...FEATURED_PRODUCTS.map((p) => p.name),
  ...PRODUCT_CATEGORIES.map((c) => `${c.name} (Category Enquiry)`),
  'Custom / Multiple Equipment Package',
];

export function EnquiryForm({ selectedProduct, onSelectProduct }: EnquiryFormProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    mobileNumber: '',
    quantity: '',
    deliveryLocation: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [formattedMessage, setFormattedMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digitsOnly = form.mobileNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    }

    if (!selectedProduct.trim()) {
      nextErrors.productInterestedIn = 'Please select a product or category.';
    }

    if (!form.deliveryLocation.trim() || form.deliveryLocation.trim().length < 2) {
      nextErrors.deliveryLocation = 'Please enter your delivery city and state.';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const lines = [
      `*New Product Enquiry — Asha Events India*`,
      ``,
      `*Full Name:* ${form.fullName.trim()}`,
      `*Mobile Number:* ${form.mobileNumber.trim()}`,
      `*Product Interested In:* ${selectedProduct.trim()}`,
      `*Quantity:* ${form.quantity.trim() || 'Not specified'}`,
      `*Delivery City / State:* ${form.deliveryLocation.trim()}`,
      `*Message:* ${form.message.trim() || 'Namaste, please share ready stock, specifications, and delivery details.'}`,
    ];

    const compiled = lines.join('\n');
    const url = buildWhatsAppEnquiryUrl(compiled);

    setFormattedMessage(compiled);
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    if (!formattedMessage) return;
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="enquiry"
      className="relative border-t border-[#272730] bg-[#0B0B0D] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column: Direct Call & Instructions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4B475] mb-3">
                Product Enquiry
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F5F2EB] leading-[1.08]">
                Ask for stock, rates &amp; Pan India delivery.
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#A3A098] leading-relaxed">
                Enter your product requirement and city below. Submitting creates a ready-to-send
                WhatsApp enquiry directly to{' '}
                <strong className="text-[#F5F2EB] font-medium">
                  {BUSINESS_INFO.defaultWhatsappDisplay}
                </strong>{' '}
                (subject to WhatsApp availability).
              </p>

              {/* Direct Call Buttons for All Three Numbers */}
              <div className="mt-8 border border-[#272730] bg-[#141418] p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4B475] mb-4">
                  Call Us Directly
                </p>
                <div className="space-y-3">
                  {BUSINESS_INFO.phones.map((phone) => (
                    <a
                      key={phone.display}
                      href={phone.telHref}
                      className="group flex items-center justify-between border border-[#272730] bg-[#0B0B0D] px-4 py-3.5 transition-colors hover:border-[#D4B475]"
                    >
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 text-[#D4B475]" />
                        <div>
                          <span className="block font-mono text-sm font-medium text-[#F5F2EB] group-hover:text-[#D4B475]">
                            {phone.display}
                          </span>
                          <span className="block text-[11px] text-[#706D66]">
                            {phone.label}
                          </span>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4B475]">
                        Call
                      </span>
                    </a>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-[#272730]">
                  <a
                    href={BUSINESS_INFO.whatsappDirectMessageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full min-h-[46px] items-center justify-center gap-2 border border-[#D4B475]/60 bg-transparent px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4B475] transition-colors hover:bg-[#D4B475] hover:text-[#0B0B0D]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Open Official WhatsApp Link</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Functional Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#272730] bg-[#141418] p-6 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="enquiry-fullName"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#D8D4CB] mb-2"
                  >
                    Full Name <span className="text-[#D4B475]">*</span>
                  </label>
                  <input
                    id="enquiry-fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({ ...form, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    placeholder="e.g. Amit Deshmukh"
                    className="w-full min-h-[46px] border border-[#272730] bg-[#0B0B0D] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#706D66] focus:border-[#D4B475] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label
                    htmlFor="enquiry-mobileNumber"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#D8D4CB] mb-2"
                  >
                    Mobile Number <span className="text-[#D4B475]">*</span>
                  </label>
                  <input
                    id="enquiry-mobileNumber"
                    type="tel"
                    inputMode="tel"
                    required
                    value={form.mobileNumber}
                    onChange={(e) => {
                      setForm({ ...form, mobileNumber: e.target.value });
                      if (errors.mobileNumber) setErrors({ ...errors, mobileNumber: undefined });
                    }}
                    placeholder="10-digit WhatsApp / mobile number"
                    className="w-full min-h-[46px] border border-[#272730] bg-[#0B0B0D] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#706D66] focus:border-[#D4B475] focus:outline-none"
                  />
                  {errors.mobileNumber && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.mobileNumber}</span>
                    </p>
                  )}
                </div>

                {/* Product Interested In */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-product"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#D8D4CB] mb-2"
                  >
                    Product Interested In <span className="text-[#D4B475]">*</span>
                  </label>
                  <select
                    id="enquiry-product"
                    required
                    value={selectedProduct}
                    onChange={(e) => {
                      onSelectProduct(e.target.value);
                      if (errors.productInterestedIn) {
                        setErrors({ ...errors, productInterestedIn: undefined });
                      }
                    }}
                    className="w-full min-h-[46px] border border-[#272730] bg-[#0B0B0D] px-4 py-3 text-sm text-[#F5F2EB] focus:border-[#D4B475] focus:outline-none"
                  >
                    {PRODUCT_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.productInterestedIn && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.productInterestedIn}</span>
                    </p>
                  )}
                </div>

                {/* Quantity */}
                <div>
                  <label
                    htmlFor="enquiry-quantity"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#D8D4CB] mb-2"
                  >
                    Quantity
                  </label>
                  <input
                    id="enquiry-quantity"
                    type="text"
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                    placeholder="e.g. 1 or 2 Units"
                    className="w-full min-h-[46px] border border-[#272730] bg-[#0B0B0D] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#706D66] focus:border-[#D4B475] focus:outline-none"
                  />
                </div>

                {/* Delivery City / State */}
                <div>
                  <label
                    htmlFor="enquiry-location"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#D8D4CB] mb-2"
                  >
                    Delivery City / State <span className="text-[#D4B475]">*</span>
                  </label>
                  <input
                    id="enquiry-location"
                    type="text"
                    required
                    value={form.deliveryLocation}
                    onChange={(e) => {
                      setForm({ ...form, deliveryLocation: e.target.value });
                      if (errors.deliveryLocation) {
                        setErrors({ ...errors, deliveryLocation: undefined });
                      }
                    }}
                    placeholder="e.g. Nagpur / Pune / Indore"
                    className="w-full min-h-[46px] border border-[#272730] bg-[#0B0B0D] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#706D66] focus:border-[#D4B475] focus:outline-none"
                  />
                  {errors.deliveryLocation && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.deliveryLocation}</span>
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#D8D4CB] mb-2"
                  >
                    Message / Event Requirement
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your event date, quantity, or transport preference..."
                    className="w-full border border-[#272730] bg-[#0B0B0D] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#706D66] focus:border-[#D4B475] focus:outline-none resize-y"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#706D66]">
                  Fields marked <span className="text-[#D4B475]">*</span> are required.
                </p>
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-[#D4B475] bg-[#D4B475] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0B0D] transition-colors hover:bg-[#E6CC98]"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Enquiry on WhatsApp</span>
                </button>
              </div>

              {/* Confirmation & Fallback Panel */}
              {submittedUrl && (
                <div
                  role="status"
                  className="mt-6 border border-[#D4B475]/50 bg-[#0B0B0D] p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#D4B475] shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[#F5F2EB]">
                        Your formatted WhatsApp enquiry is ready.
                      </p>
                      <p className="mt-1 text-xs text-[#A3A098]">
                        If WhatsApp did not open automatically, use the button below or copy your
                        message.
                      </p>
                      <pre className="mt-3 whitespace-pre-wrap border border-[#272730] bg-[#141418] p-3 font-mono text-[11px] text-[#D8D4CB]">
                        {formattedMessage}
                      </pre>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        <a
                          href={submittedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-[#D4B475] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0D]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Open WhatsApp ({BUSINESS_INFO.defaultWhatsappDisplay})</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyMessage}
                          className="inline-flex items-center gap-1.5 border border-[#272730] px-4 py-2 text-xs uppercase tracking-[0.14em] text-[#F5F2EB] hover:border-[#D4B475]"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#D4B475]" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Text</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
