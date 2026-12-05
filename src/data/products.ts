import foamImg from '../assets/cat-foam-machine.jpg';
import bubbleImg from '../assets/cat-bubble-machine.jpg';
import pandaImg from '../assets/prod-panda-mascot.jpg';
import gorillaImg from '../assets/prod-gorilla-mascot.jpg';
import djLightingImg from '../assets/cat-dj-lighting.jpg';
import sfxImg from '../assets/cat-sfx-equipment.jpg';

export interface ProductSpecItem {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  categoryId: string;
  categoryLabel: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  /**
   * Editable sample specifications placeholder.
   * Replace with verified model specifications, sizing, or packaging details from Asha Events India.
   */
  sampleSpecifications: ProductSpecItem[];
  sampleNote: string;
}

export const FEATURED_PRODUCTS: Product[] = [
  {
    id: 'foam-machine-4000w-s-pro',
    name: 'Foam Machine 4000W S Pro',
    categoryId: 'foam-machines',
    categoryLabel: 'Foam Machines',
    shortDescription:
      'High-capacity event foam machine made for rain-dance setups, Holi & summer foam parties, resorts, and large outdoor events.',
    image: foamImg,
    imageAlt: 'Foam Machine 4000W S Pro throwing dense white party foam',
    sampleSpecifications: [
      { label: 'Model Name', value: '4000W S Pro (Sample Listing)' },
      { label: 'Stand / Setup', value: '[Editable: Tripod / Stand Details]' },
      { label: 'Best For', value: 'Rain Dance, Holi Parties & Resorts' },
    ],
    sampleNote: 'Sample details — message on WhatsApp to confirm exact specs & stock.',
  },
  {
    id: 'professional-bubble-machine',
    name: 'Professional Bubble Machine',
    categoryId: 'bubble-machines',
    categoryLabel: 'Bubble Machines',
    shortDescription:
      'Commercial double-wheel bubble machine built for bride-groom entries, haldi ceremonies, birthday parties, and stage shows.',
    image: bubbleImg,
    imageAlt: 'Professional Bubble Machine producing stage bubbles',
    sampleSpecifications: [
      { label: 'Product Type', value: 'Commercial Bubble Machine' },
      { label: 'Control Option', value: '[Editable: Switch / Remote / DMX]' },
      { label: 'Best For', value: 'Shaadi Entries, Haldi & Birthday Events' },
    ],
    sampleNote: 'Sample details — message on WhatsApp to confirm tank & output info.',
  },
  {
    id: 'imported-panda-mascot-costume',
    name: 'Imported Panda Mascot Costume',
    categoryId: 'mascot-costumes',
    categoryLabel: 'Mascot Costumes',
    shortDescription:
      'Super-popular imported Panda character mascot suit for kids birthday parties, wedding welcomes, mall events, and fun celebrations.',
    image: pandaImg,
    imageAlt: 'Imported Panda Mascot Costume entertaining guests at an event',
    sampleSpecifications: [
      { label: 'Quality', value: 'Imported Full-Body Suit (Sample)' },
      { label: 'Size / Height', value: '[Editable: Standard Adult Fit]' },
      { label: 'Set Includes', value: '[Editable: Head, Body, Gloves & Shoes]' },
    ],
    sampleNote: 'Sample details — message on WhatsApp to check ready stock & variants.',
  },
  {
    id: 'gorilla-mascot-costume',
    name: 'Gorilla Mascot Costume',
    categoryId: 'mascot-costumes',
    categoryLabel: 'Mascot Costumes',
    shortDescription:
      'Eye-catching Gorilla mascot costume ideal for grand baraat welcomes, DJ stage acts, theme parties, and promotional shows.',
    image: gorillaImg,
    imageAlt: 'Gorilla Mascot Costume performing on an event stage',
    sampleSpecifications: [
      { label: 'Product Type', value: 'Full-Body Mascot Costume' },
      { label: 'Size / Comfort', value: '[Editable: Adult Fit & Air Fan Details]' },
      { label: 'Best For', value: 'Baraat Entry, DJ Nights & Theme Parties' },
    ],
    sampleNote: 'Sample details — message on WhatsApp for latest stock & video.',
  },
  {
    id: 'professional-dj-lighting-equipment',
    name: 'Professional DJ Lighting Equipment',
    categoryId: 'dj-stage-lighting',
    categoryLabel: 'DJ & Stage Lighting',
    shortDescription:
      'Stage and DJ lighting fixtures including moving-head beams and LED par cans for sangeet floors, garba nights, and live stages.',
    image: djLightingImg,
    imageAlt: 'Professional DJ lights mounted on stage truss with bright beams',
    sampleSpecifications: [
      { label: 'Light Type', value: '[Editable: Sharpy / Par / Wash Light]' },
      { label: 'Fitting', value: 'Truss & Floor Stand Compatible' },
      { label: 'Best For', value: 'DJ Floors, Sangeet & Live Events' },
    ],
    sampleNote: 'Sample details — message on WhatsApp to confirm wattage & models.',
  },
  {
    id: 'event-special-effects-equipment',
    name: 'Event Special Effects Equipment',
    categoryId: 'special-effects-equipment',
    categoryLabel: 'Special Effects Equipment',
    shortDescription:
      'Reliable stage special effects machines for royal varmala entries, dry-ice/fog floor effects, and big celebration moments.',
    image: sfxImg,
    imageAlt: 'Event special effects equipment units creating spark plumes on stage',
    sampleSpecifications: [
      { label: 'Effect Type', value: '[Editable: Cold Spark / Fog / CO2 Unit]' },
      { label: 'Operation', value: '[Editable: Wireless Remote / DMX]' },
      { label: 'Best For', value: 'Varmala Entry, Stage Shows & Launches' },
    ],
    sampleNote: 'Sample details — message on WhatsApp for unit & powder details.',
  },
];
