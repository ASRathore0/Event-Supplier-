import foamImg from '../assets/cat-foam-machine.jpg';
import bubbleImg from '../assets/cat-bubble-machine.jpg';
import sfxImg from '../assets/cat-sfx-equipment.jpg';
import pandaImg from '../assets/prod-panda-mascot.jpg';
import gorillaImg from '../assets/prod-gorilla-mascot.jpg';
import djLightingImg from '../assets/cat-dj-lighting.jpg';
import productionImg from '../assets/cat-event-production.jpg';
import showroomImg from '../assets/about-showroom.jpg';

export type GalleryMediaType = 'image' | 'video';

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Foam Machine Demo'
    | 'Bubble Machine Demo'
    | 'Mascot Performance'
    | 'Equipment Showcase'
    | 'Customer Installation'
    | 'Event Production Video';
  mediaType: GalleryMediaType;
  /** Preview poster/image (imported local asset so Vite bundles & optimizes it cleanly). */
  image: string;
  /**
   * Optional local MP4 video path placed inside `public/media/` (e.g. `/media/foam-demo.mp4`).
   * Leave undefined until actual Instagram Reel / demo video MP4s are added.
   */
  videoSrc?: string;
  aspect: 'tall' | 'wide' | 'square';
  caption: string;
  /** Explicitly identifies illustrative placeholder media so real client work is never misrepresented. */
  isEditablePlaceholder: boolean;
}

/**
 * Editable Event Gallery Data
 *
 * HOW TO REPLACE WITH ACTUAL @ashaeventsindia MEDIA:
 * 1. Save your Instagram photos or reels in `src/assets/gallery/` or `public/media/`.
 * 2. Import image files at the top of this file or reference `/media/your-reel.mp4` in `videoSrc`.
 * 3. Update `title`, `caption`, and set `isEditablePlaceholder: false` for verified company posts.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-foam-demo',
    title: 'Foam Machine 4000W S Pro Demo',
    category: 'Foam Machine Demo',
    mediaType: 'video',
    image: foamImg,
    // Drop your reel at public/media/foam-demo.mp4 and uncomment below:
    // videoSrc: '/media/foam-demo.mp4',
    aspect: 'wide',
    caption:
      'Sample foam machine demo slot. Replace this with your @ashaeventsindia foam party reel.',
    isEditablePlaceholder: true,
  },
  {
    id: 'gallery-gorilla-mascot',
    title: 'Gorilla Mascot Event Entry',
    category: 'Mascot Performance',
    mediaType: 'image',
    image: gorillaImg,
    aspect: 'tall',
    caption:
      'Sample mascot showcase for baraat welcomes, birthday parties, and stage acts.',
    isEditablePlaceholder: true,
  },
  {
    id: 'gallery-bubble-demo',
    title: 'Commercial Bubble Machine Demo',
    category: 'Bubble Machine Demo',
    mediaType: 'video',
    image: bubbleImg,
    // videoSrc: '/media/bubble-demo.mp4',
    aspect: 'square',
    caption:
      'Sample bubble effect preview. Add your @ashaeventsindia demonstration clip here.',
    isEditablePlaceholder: true,
  },
  {
    id: 'gallery-sfx-installation',
    title: 'Stage Special Effects Setup',
    category: 'Customer Installation',
    mediaType: 'image',
    image: sfxImg,
    aspect: 'square',
    caption:
      'Sample special effects stage setup for wedding entries and live celebrations.',
    isEditablePlaceholder: true,
  },
  {
    id: 'gallery-panda-mascot',
    title: 'Panda Mascot Party Appearance',
    category: 'Mascot Performance',
    mediaType: 'image',
    image: pandaImg,
    aspect: 'square',
    caption:
      'Sample Panda mascot crowd interaction. Replace with photos from your recent events.',
    isEditablePlaceholder: true,
  },
  {
    id: 'gallery-dj-lighting-rig',
    title: 'DJ & Stage Lighting Setup',
    category: 'Event Production Video',
    mediaType: 'video',
    image: djLightingImg,
    // videoSrc: '/media/lighting-rig.mp4',
    aspect: 'wide',
    caption:
      'Sample DJ lighting showcase. Add an MP4 reel to public/media/ for direct playback.',
    isEditablePlaceholder: true,
  },
  {
    id: 'gallery-equipment-inventory',
    title: 'Flight Cases & Stage Controllers',
    category: 'Equipment Showcase',
    mediaType: 'image',
    image: productionImg,
    aspect: 'square',
    caption:
      'Sample production equipment and road cases ready for event transport.',
    isEditablePlaceholder: true,
  },
  {
    id: 'gallery-dispatch-bay',
    title: 'Showroom & All-India Dispatch',
    category: 'Equipment Showcase',
    mediaType: 'image',
    image: showroomImg,
    aspect: 'wide',
    caption:
      'Sample dispatch & display slot. Replace with actual photos from our Nagpur shop.',
    isEditablePlaceholder: true,
  },
];
