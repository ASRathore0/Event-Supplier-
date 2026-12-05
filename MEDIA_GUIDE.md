# Asha Events India — Media & Content Replacement Guide

This project uses local image assets in `src/assets/` and supports optional local MP4 videos in `public/media/` so you can easily swap in real photos and Instagram Reels from `@ashaeventsindia`.

## 1. Adding Hero Background Videos
Place MP4 clips inside `src/assets/media/`:
- `src/assets/media/hero-desktop.mp4` — 16:9 widescreen event production reel (foam machines, DJ lighting, mascots, bubbles)
- `src/assets/media/hero-mobile.mp4` — 9:16 vertical reel for mobile devices

`src/components/Hero.tsx` automatically detects those files at build time without triggering 404 requests and falls back cleanly to the high-resolution images in `src/assets/` otherwise.

## 2. Replacing Product & Category Photos
Edit `src/data/categories.ts` and `src/data/products.ts`:
- Replace images in `src/assets/` or update the imports.
- Update `sampleSpecifications` and `sampleNote` in `src/data/products.ts` with verified model specifications, sizing, and current stock details.

## 3. Updating the Event Gallery
Edit `src/data/gallery.ts`:
- Place MP4 demonstration clips inside `public/media/` (for example, `public/media/foam-demo.mp4`).
- Uncomment or set `videoSrc: '/media/your-file.mp4'` on video gallery items.
- Replace `image` imports with authentic photos from your events and set `isEditablePlaceholder: false`.
