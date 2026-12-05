import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, PhoneCall } from 'lucide-react';
import heroDesktopPoster from '../assets/hero-stage-production.jpg';
import heroMobilePoster from '../assets/hero-mobile-vertical.jpg';
import { BUSINESS_INFO } from '../data/business';

/**
 * Optional local hero videos can be placed in `src/assets/media/`:
 *   - `src/assets/media/hero-desktop.mp4` (16:9 widescreen production showcase)
 *   - `src/assets/media/hero-mobile.mp4`  (9:16 vertical mobile reel)
 * Vite checks this folder at build time without making failing network requests.
 * When MP4 files are not present, the hero renders high-resolution local photography
 * with subtle motion and stage-atmosphere particles.
 */
const HERO_VIDEOS = import.meta.glob('../assets/media/*.mp4', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const HERO_DESKTOP_VIDEO = HERO_VIDEOS['../assets/media/hero-desktop.mp4'];
const HERO_MOBILE_VIDEO = HERO_VIDEOS['../assets/media/hero-mobile.mp4'];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hasDesktopVideo = Boolean(HERO_DESKTOP_VIDEO);
  const hasMobileVideo = Boolean(HERO_MOBILE_VIDEO);

  // Subtle ambient stage dust & bubble-glint canvas overlay
  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;

    interface Particle {
      x: number;
      y: number;
      r: number;
      vy: number;
      vx: number;
      alpha: number;
    }

    const particles: Particle[] = [];

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const initParticles = () => {
      particles.length = 0;
      const count = width < 640 ? 18 : 34;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.8 + Math.random() * 2.1,
          vy: -(0.12 + Math.random() * 0.35),
          vx: (Math.random() - 0.5) * 0.2,
          alpha: 0.12 + Math.random() * 0.32,
        });
      }
    };

    resize();
    initParticles();

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 180, 117, ${p.alpha})`;
        ctx.fill();
      }
      animationId = requestAnimationFrame(draw);
    };

    animationId = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="home"
      className="relative flex min-h-[82svh] lg:min-h-[96svh] items-end pb-14 pt-28 sm:pb-20 sm:pt-32 lg:items-center lg:py-32 overflow-hidden bg-[#0B0B0D]"
    >
      {/* Desktop / Tablet Media Layer */}
      <div className="hidden md:block absolute inset-0 overflow-hidden">
        {hasDesktopVideo && !prefersReducedMotion ? (
          <video
            className="h-full w-full object-cover object-center"
            src={HERO_DESKTOP_VIDEO}
            poster={heroDesktopPoster}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-hidden="true"
          />
        ) : (
          <img
            src={heroDesktopPoster}
            alt="Professional event production stage with moving-head DJ beams, foam effects, and drifting bubbles"
            className={`h-full w-full object-cover object-center ${
              prefersReducedMotion ? '' : 'animate-hero-kenburns'
            }`}
          />
        )}
      </div>

      {/* Mobile Vertical Media Layer */}
      <div className="block md:hidden absolute inset-0 overflow-hidden">
        {hasMobileVideo && !prefersReducedMotion ? (
          <video
            className="h-full w-full object-cover object-center"
            src={HERO_MOBILE_VIDEO}
            poster={heroMobilePoster}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-hidden="true"
          />
        ) : (
          <img
            src={heroMobilePoster}
            alt="Event production stage lighting with champagne-gold spotlights, foam mist, and bubbles"
            className="h-full w-full object-cover object-center"
          />
        )}
      </div>

      {/* Ambient Stage Particle Layer */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
      />

      {/* Editorial Darkening Overlays for Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/65 to-[#0B0B0D]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D]/90 via-[#0B0B0D]/45 to-transparent"
      />

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex max-w-full items-center gap-2 sm:gap-3 border border-[#D4B475]/40 bg-[#0B0B0D]/70 px-2.5 py-1 sm:px-3.5 sm:py-1.5 mb-5 sm:mb-6"
          >
            <span className="h-1.5 w-1.5 shrink-0 bg-[#D4B475]" />
            <span className="font-sans sm:font-mono font-medium sm:font-normal text-[9px] min-[390px]:text-[9.5px] sm:text-xs uppercase tracking-[0.06em] min-[390px]:tracking-[0.08em] sm:tracking-[0.22em] whitespace-nowrap text-[#D4B475]">
              EVENT PRODUCTS &amp; PROFESSIONAL EQUIPMENT
            </span>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="font-display text-4xl sm:text-6xl lg:text-[4.75rem] font-semibold tracking-tight text-[#F5F2EB] leading-[1.02]"
          >
            MAKE EVERY EVENT
            <span className="block text-[#D4B475] italic font-medium mt-1">
              AN EXPERIENCE.
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="mt-6 max-w-xl text-sm sm:text-base lg:text-lg text-[#D8D4CB] leading-relaxed"
          >
            Discover professional event equipment, special effects machines and entertainment
            products designed to make every celebration unforgettable.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4"
          >
            <a
              href="#products"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-[#D4B475] bg-[#D4B475] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0B0D] transition-all duration-300 hover:bg-[#E6CC98] hover:border-[#E6CC98]"
            >
              <span>EXPLORE PRODUCTS</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-[#F5F2EB]/30 bg-[#0B0B0D]/60 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F2EB] transition-all duration-300 hover:border-[#D4B475] hover:text-[#D4B475]"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              <span>CONTACT US</span>
            </a>
          </motion.div>

          {/* Subtle Location & Delivery Bar */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.42 }}
            className="mt-10 sm:mt-12 pt-6 border-t border-[#F5F2EB]/15 flex flex-wrap items-center gap-x-8 gap-y-2 text-xs text-[#A3A098]"
          >
            <span className="font-mono uppercase tracking-[0.14em]">
              Based In: <strong className="text-[#F5F2EB] font-medium">Nagpur, Maharashtra</strong>
            </span>
            <span className="font-mono uppercase tracking-[0.14em]">
              Supply: <strong className="text-[#D4B475] font-medium">{BUSINESS_INFO.coverage}</strong>
            </span>
            <span className="font-mono uppercase tracking-[0.14em]">
              Call / WhatsApp:{' '}
              <a
                href={BUSINESS_INFO.phones[0].telHref}
                className="text-[#F5F2EB] hover:text-[#D4B475] transition-colors"
              >
                {BUSINESS_INFO.phones[0].display}
              </a>
            </span>
          </motion.div>
        </div>
      </div>

      {/* Subtle Animated Scroll Indicator */}
      <a
        href="#categories"
        aria-label="Scroll to product categories"
        className="hidden sm:flex absolute bottom-7 right-6 lg:right-10 z-10 flex-col items-center gap-2 text-[#A3A098] hover:text-[#D4B475] transition-colors"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.26em] [writing-mode:vertical-rl]">
          Scroll
        </span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4 text-[#D4B475]" />
        </motion.span>
      </a>
    </section>
  );
}
