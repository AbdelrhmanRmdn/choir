import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Wand2 } from 'lucide-react';
import type { Dict } from '../i18n/dictionaries';
import { HERO_IMAGE, heroTone, maestro } from '../data/site';
import { useCurtainOpen } from './GlobalCurtains';

interface HeroProps {
  t: Dict;
  isAr: boolean;
}

export default function Hero({ t, isAr }: HeroProps) {
  const open = useCurtainOpen();
  const reduce = useReducedMotion();
  const [tone, setTone] = useState<'sepia' | 'original'>(heroTone);

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden pt-20 sm:pt-24 pb-14 vignette" aria-label="Hero">
      <div className="absolute inset-0 bg-gradient-to-b from-stage via-[#1d0f0a] to-black" />
      <HeroSpotlight active={open} />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-8rem)] max-w-3xl flex-col items-center justify-center px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={open ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 2.2, duration: 1.1, ease: 'easeOut' }}
          className="font-ruqaa text-4xl sm:text-5xl lg:text-6xl text-gold drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)]"
        >
          {t.choirNameAr}
        </motion.h1>

        {/* Choir photo — fills the square, no frame */}
        <motion.figure
          initial={{ opacity: 0, y: 40 }}
          animate={open ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 2.5, duration: 1.2, ease: 'easeOut' }}
          className="relative mt-6 w-full"
        >
          <div className="relative overflow-hidden" style={{ boxShadow: 'inset 0 0 40px rgba(0,0,0,0.7)' }}>
            <motion.div
              className="relative aspect-[4/5] sm:aspect-video"
              initial={reduce ? { scale: 1 } : { scale: 1.08 }}
              animate={open ? { scale: 1 } : {}}
              transition={{ duration: 6, ease: 'easeOut', delay: 2.5 }}
            >
              <img
                src={HERO_IMAGE}
                alt={t.choirNameAr}
                className="h-full w-full object-cover object-top transition-[filter] duration-700"
                style={{
                  objectPosition: 'center top',
                  filter: tone === 'sepia' ? 'sepia(0.55) contrast(1.05) brightness(0.95) saturate(0.85)' : 'none',
                }}
              />
              {/* film grain + vignette on the photo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E\")",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ boxShadow: 'inset 0 0 80px rgba(0,0,0,0.55)' }}
              />
              {/* single spotlight sweep */}
              {open && !reduce && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-1/3"
                  style={{
                    background: 'linear-gradient(100deg, transparent, rgba(243,217,138,0.25), transparent)',
                    filter: 'blur(6px)',
                  }}
                  initial={{ left: '-40%' }}
                  animate={{ left: '110%' }}
                  transition={{ duration: 2.4, ease: 'easeInOut', delay: 3.2 }}
                />
              )}
            </motion.div>
          </div>

          {/* Maestro floating label */}
          <MaestroLabel t={t} isAr={isAr} />

          {/* sepia / original toggle */}
          <button
            type="button"
            onClick={() => setTone(s => (s === 'sepia' ? 'original' : 'sepia'))}
            aria-label={tone === 'sepia' ? 'Original colors' : 'Sepia tone'}
            className="absolute -top-3 -end-3 flex h-9 w-9 items-center justify-center rounded-full border border-gold/60 bg-stage/90 text-gold transition-colors hover:bg-velvet"
          >
            <Wand2 className="h-4 w-4" />
          </button>
        </motion.figure>
      </div>

      {/* wooden stage-floor strip with soft reflection */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 inset-x-0 h-20 z-[5]">
        <div
          className="h-10 w-full"
          style={{
            background:
              'repeating-linear-gradient(90deg, rgba(96,62,36,0.9) 0 46px, rgba(70,45,26,0.9) 46px 50px), linear-gradient(180deg, rgba(201,162,74,0.25), transparent 60%)',
          }}
        />
        <div
          className="h-10 w-full opacity-40"
          style={{ background: 'linear-gradient(180deg, rgba(201,162,74,0.18), transparent)' }}
        />
      </div>
    </section>
  );
}

function HeroSpotlight({ active }: { active: boolean }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute left-1/2 top-0 h-[120%] w-[60%] -translate-x-1/2 origin-top"
        style={{
          background:
            'conic-gradient(from 180deg at 50% 0%, transparent 42%, rgba(243,217,138,0.12) 47%, rgba(243,217,138,0.2) 50%, rgba(243,217,138,0.12) 53%, transparent 58%)',
          filter: 'blur(8px)',
        }}
        animate={active ? { opacity: [0.5, 1, 0.5] } : { opacity: 0.4 }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}

function MaestroLabel({ t, isAr }: { t: Dict; isAr: boolean }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="absolute top-1/3 left-1/2 -translate-x-1/2" style={{ insetInlineStart: '50%' }}>
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.35 }}
            className="absolute bottom-full left-1/2 mb-3 w-64 -translate-x-1/2 rounded-lg gold-frame bg-stage/95 p-4 text-start shadow-[0_16px_40px_rgba(0,0,0,0.8)]"
          >
            <p className="font-ruqaa text-lg text-gold">{isAr ? maestro.nameAr : maestro.nameEn}</p>
            <p className="mt-0.5 font-cairo text-[10px] text-cream/60">{isAr ? maestro.roleAr : maestro.roleEn}</p>
            <p className="mt-2 font-amiri text-sm leading-relaxed text-cream/80">
              {isAr ? maestro.bioAr : maestro.bioEn}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        onClick={() => setExpanded(e => !e)}
        aria-expanded={expanded}
        className="flex items-center gap-1.5 rounded-full border border-gold/70 bg-stage/85 px-3 py-1 font-cairo text-[10px] sm:text-xs text-gold shadow-[0_0_16px_rgba(201,162,74,0.4)] transition-colors hover:bg-velvet"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_6px_rgba(201,162,74,0.9)]" aria-hidden="true" />
        {isAr ? 'المايستو' : 'The Maestro'}
      </button>
    </div>
  );
}
