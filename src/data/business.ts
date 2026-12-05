export interface ContactPhone {
  display: string;
  e164: string;
  telHref: string;
  label: string;
}

export const BUSINESS_INFO = {
  name: 'Asha Events India',
  shortName: 'ASHA EVENTS INDIA',
  tagline: 'Event Products & Professional Equipment Supplier',
  location: 'Nagpur, Maharashtra, India',
  coverage: 'Pan India Delivery',
  instagramHandle: '@ashaeventsindia',
  instagramUrl: 'https://www.instagram.com/ashaeventsindia/',
  whatsappDirectMessageUrl: 'https://wa.me/message/XPTKJHFLEYPJE1',
  defaultWhatsappNumber: '919325649291',
  defaultWhatsappDisplay: '9325649291',
  address:
    'Shop No. 1, Awle Babu Chowk, SV Enclave Apartment, Lashkari Bagh, Nagpur, Maharashtra – 440017.',
  googleMapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Shop+No.+1+Awle+Babu+Chowk+SV+Enclave+Apartment+Lashkari+Bagh+Nagpur+Maharashtra+440017',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Awle+Babu+Chowk,+Lashkari+Bagh,+Nagpur,+Maharashtra+440017&t=&z=16&ie=UTF8&iwloc=&output=embed',
  phones: [
    {
      display: '9325649291',
      e164: '919325649291',
      telHref: 'tel:+919325649291',
      label: 'Main Enquiry & WhatsApp Number',
    },
    {
      display: '8793312249',
      e164: '918793312249',
      telHref: 'tel:+918793312249',
      label: 'Sales & Product Desk',
    },
    {
      display: '8856922249',
      e164: '918856922249',
      telHref: 'tel:+918856922249',
      label: 'Order & Dispatch Support',
    },
  ] as ContactPhone[],
} as const;

export function buildWhatsAppEnquiryUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS_INFO.defaultWhatsappNumber}?text=${encoded}`;
}

export function buildProductWhatsAppUrl(productName: string): string {
  const msg = [
    `Namaste Asha Events India,`,
    `I want to enquire about: *${productName}*`,
    ``,
    `Please share product details, ready stock availability, and delivery info.`,
  ].join('\n');
  return buildWhatsAppEnquiryUrl(msg);
}
