import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Film,
  Image as ImageIcon,
} from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { GALLERY_ITEMS, type GalleryItem } from '../data/gallery';
import { BUSINESS_INFO } from '../data/business';

export function Gallery() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'image' | 'video'>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems =
    activeFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.mediaType === activeFilter);

  const selectedItem: GalleryItem | null =
    selectedIndex !== null ? visibleItems[selectedIndex] ?? null : null;

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, handlePrev, handleNext]);

  return (
    <section
      id="gallery"
      className="relative border-t border-[#272730] bg-[#0B0B0D] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D4B475] mb-3">
              Our Work &amp; Event Gallery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F5F2EB] leading-[1.08]">
              Machines &amp; mascots in action at celebrations.
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3">
            <p className="max-w-md text-xs sm:text-sm text-[#A3A098] lg:text-right leading-relaxed">
              Gallery slots are ready for your event photos &amp; demo videos (currently showing
              sample visuals—update anytime in{' '}
              <code className="text-[#D4B475] font-mono text-xs">src/data/gallery.ts</code>).
            </p>

            {/* Media Type Filter */}
            <div className="inline-flex border border-[#272730] bg-[#141418]">
              {[
                { key: 'all', label: 'All Media' },
                { key: 'image', label: 'Photos' },
                { key: 'video', label: 'Video Demos' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setActiveFilter(tab.key as 'all' | 'image' | 'video');
                    setSelectedIndex(null);
                  }}
                  className={`px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors ${
                    activeFilter === tab.key
                      ? 'bg-[#D4B475] text-[#0B0B0D] font-semibold'
                      : 'text-[#A3A098] hover:text-[#F5F2EB]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Editorial Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
          {visibleItems.map((item, idx) => {
            const colSpan =
              item.aspect === 'wide'
                ? 'lg:col-span-6'
                : item.aspect === 'tall'
                  ? 'lg:col-span-4'
                  : 'lg:col-span-3';

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
                className={`${colSpan} group relative overflow-hidden border border-[#272730] bg-[#141418] text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D4B475]`}
              >
                <div className="relative h-64 sm:h-72 lg:h-80 w-full overflow-hidden">
                  {item.mediaType === 'video' && item.videoSrc ? (
                    <video
                      src={item.videoSrc}
                      poster={item.image}
                      muted
                      loop
                      playsInline
                      autoPlay
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  )}

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/30 to-transparent"
                  />

                  {/* Top Media Badge */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 border border-[#D4B475]/40 bg-[#0B0B0D]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4B475]">
                      {item.mediaType === 'video' ? (
                        <>
                          <Film className="h-3 w-3" />
                          <span>Video Slot</span>
                        </>
                      ) : (
                        <>
                          <ImageIcon className="h-3 w-3" />
                          <span>{item.category}</span>
                        </>
                      )}
                    </span>

                    <span className="inline-flex h-8 w-8 items-center justify-center border border-[#F5F2EB]/25 bg-[#0B0B0D]/75 text-[#F5F2EB] transition-colors group-hover:border-[#D4B475] group-hover:text-[#D4B475]">
                      {item.mediaType === 'video' ? (
                        <Play className="h-3.5 w-3.5 fill-current" />
                      ) : (
                        <Maximize2 className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </div>

                  {/* Bottom Caption */}
                  <div className="absolute bottom-0 inset-x-0 p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4B475] mb-1">
                      {item.category}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F5F2EB] leading-tight">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Instagram CTA */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 border border-[#272730] bg-[#141418] p-6 sm:p-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D4B475]">
              {BUSINESS_INFO.instagramHandle}
            </p>
            <p className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#F5F2EB]">
              Watch real machine demos, mascot videos &amp; new stock on Instagram.
            </p>
          </div>
          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 border border-[#D4B475] bg-[#D4B475] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0D] transition-colors hover:bg-[#E6CC98]"
          >
            <InstagramIcon className="h-4 w-4" />
            <span>SEE OUR LATEST WORK ON INSTAGRAM</span>
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0D]/95 p-4 sm:p-6"
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
          >
            <div
              className="relative w-full max-w-5xl border border-[#272730] bg-[#141418]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-[#272730] px-4 sm:px-6 py-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D4B475]">
                    {selectedItem.category}
                    {selectedItem.isEditablePlaceholder ? ' · Illustrative Placeholder' : ''}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F5F2EB]">
                    {selectedItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close lightbox"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#272730] text-[#F5F2EB] hover:border-[#D4B475] hover:text-[#D4B475]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Media Frame */}
              <div className="relative bg-[#0B0B0D] aspect-[16/10] w-full overflow-hidden">
                {selectedItem.mediaType === 'video' && selectedItem.videoSrc ? (
                  <video
                    src={selectedItem.videoSrc}
                    poster={selectedItem.image}
                    controls
                    autoPlay
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    className="h-full w-full object-contain"
                  />
                )}

                {selectedItem.mediaType === 'video' && !selectedItem.videoSrc && (
                  <div className="absolute bottom-4 left-4 right-4 sm:right-auto border border-[#D4B475]/50 bg-[#0B0B0D]/90 px-4 py-2.5 text-xs text-[#F5F2EB]">
                    Video demo slot — place your MP4 reel in{' '}
                    <code className="text-[#D4B475] font-mono">public/media/</code> and link it in{' '}
                    <code className="text-[#D4B475] font-mono">src/data/gallery.ts</code>, or view
                    live reels on{' '}
                    <a
                      href={BUSINESS_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#D4B475] underline"
                    >
                      Instagram
                    </a>
                    .
                  </div>
                )}
              </div>

              {/* Footer Controls */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#272730] px-4 sm:px-6 py-4">
                <p className="text-xs sm:text-sm text-[#A3A098]">{selectedItem.caption}</p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous gallery item"
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#272730] text-[#F5F2EB] hover:border-[#D4B475] hover:text-[#D4B475]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next gallery item"
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#272730] text-[#F5F2EB] hover:border-[#D4B475] hover:text-[#D4B475]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
