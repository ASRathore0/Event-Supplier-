import foamImg from '../assets/cat-foam-machine.jpg';
import bubbleImg from '../assets/cat-bubble-machine.jpg';
import sfxImg from '../assets/cat-sfx-equipment.jpg';
import mascotImg from '../assets/prod-gorilla-mascot.jpg';
import djLightingImg from '../assets/cat-dj-lighting.jpg';
import productionImg from '../assets/cat-event-production.jpg';
import accessoriesImg from '../assets/cat-party-accessories.jpg';

export interface ProductCategory {
  id: string;
  index: string;
  name: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'foam-machines',
    index: '01',
    name: 'Foam Machines',
    shortDescription:
      'Heavy-duty foam cannons and rain-dance foam machines ideal for Holi parties, pool events, resorts, and outdoor celebrations.',
    image: foamImg,
    imageAlt: 'Commercial stainless steel foam machine projecting thick foam',
  },
  {
    id: 'bubble-machines',
    index: '02',
    name: 'Bubble Machines',
    shortDescription:
      'High-output bubble machines for wedding entries, haldi functions, kids birthday parties, and stage celebrations.',
    image: bubbleImg,
    imageAlt: 'Dual-wheel commercial bubble machine running under stage lights',
  },
  {
    id: 'special-effects-equipment',
    index: '03',
    name: 'Special Effects Equipment',
    shortDescription:
      'Stage SFX machines for grand varmala & baraat entries, sangeet nights, corporate events, and live stage shows.',
    image: sfxImg,
    imageAlt: 'Stage special effects machines firing warm spark fountains',
  },
  {
    id: 'mascot-costumes',
    index: '04',
    name: 'Mascot Costumes',
    shortDescription:
      'Imported Panda and Gorilla full-body mascot suits for welcome entries, birthday parties, theme events, and brand promotions.',
    image: mascotImg,
    imageAlt: 'Full-body Gorilla mascot costume on stage',
  },
  {
    id: 'dj-stage-lighting',
    index: '05',
    name: 'DJ & Stage Lighting',
    shortDescription:
      'Moving-head sharpy beams, LED par lights, and stage lighting setups trusted by Indian DJs, wedding planners, and event decorators.',
    image: djLightingImg,
    imageAlt: 'Moving-head DJ beam lights and LED par lights mounted on stage truss',
  },
  {
    id: 'event-production-equipment',
    index: '06',
    name: 'Event Production Equipment',
    shortDescription:
      'Stage truss, flight cases, lighting controllers, and core setup equipment for tent houses, decorators, and event rental businesses.',
    image: productionImg,
    imageAlt: 'Stage truss, flight cases, and lighting controller equipment',
  },
  {
    id: 'party-entertainment-accessories',
    index: '07',
    name: 'Party & Entertainment Accessories',
    shortDescription:
      'Handheld launchers, wireless remotes, foam & bubble liquids, and event accessories ready for all-India dispatch from Nagpur.',
    image: accessoriesImg,
    imageAlt: 'Handheld party launchers, LED sticks, remotes, and effect fluid bottles',
  },
];
