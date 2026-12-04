import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Disc3, X } from 'lucide-react';
import { repertoire, eraKeys, type RepertoireRecord } from '../data/repertoire';
import type { Dict } from '../i18n/dictionaries';
import SectionHeading from './SectionHeading';
import { reveal } from '../hooks/useReveal';

// Illustrated sleeve palettes — vintage tones per era, Arabesque patterns only (no photos).
const eraSleeve: Record<RepertoireRecord['era'], { bg: string; accent: string }> = {
  ummKulthum: { bg: 'linear-gradient(150deg,#6a1224 0%,#3a0810 100%)', accent: '#e8c97d' },
  abdelHalim: { bg: 'linear-gradient(150deg,#7a4a20 0%,#2e1808 100%)', accent: '#f3d98a' },
  goldenAge: { bg: 'linear-gradient(150deg,#4a3a20 0%,#1d1408 100%)', accent: '#e0c080' },
  muwashshahat: { bg: 'linear-gradient(150deg,#2e4a3a 0%,#0d1a14 100%)', accent: '#c9d9a0' },
  patrioticFolk: { bg: 'linear-gradient(150deg,#5a2e1a 0%,#200f08 100%)', accent: '#e8b070' },
};

function Sleeve({ record, t, isAr, onOpen }: { record: RepertoireRecord; t: Dict; isAr: boolean; onOpen: () => void }) {
  const s = eraSleeve[record.era];
  return (
    <motion.button
      type="button"
      {...reveal(0)}
      onClick={onOpen}
      className="group relative w-40 sm:w-48 shrink-0 rounded-sm p-2.5 pb-3 text-start shadow-[0_14px_36px_rgba(0,0,0,0.65)] transition-transform duration-500 hover:-translate-y-2 hover:rotate-1 focus-visible:-translate-y-2"
      style={{ background: 'linear-gradient(160deg,#efe3c8,#dcc9a0)' }}
      aria-label={isAr ? record.titleAr : record.titleEn}
    >
      {/* sleeve art: gold calligraphy + Arabesque pattern, no photos */}
      <div
        className="relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-sm p-3"
        style={{ background: s.bg }}
      >
        {/* arabesque lattice */}
        <svg aria-hidden="true" className="absolute inset-0 h-full w-full opacity-20">
          <defs>
            <pattern id={`arb-${record.id}`} width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M14 0 L28 14 L14 28 L0 14 Z" fill="none" stroke={s.accent} strokeWidth="1" />
              <circle cx="14" cy="14" r="3" fill="none" stroke={s.accent} strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#arb-${record.id})`} />
        </svg>
        {/* peeking vinyl */}
        <div
          aria-hidden="true"
          className="absolute end-[-18%] top-1/2 h-[85%] w-[85%] -translate-y-1/2 rounded-full transition-transform duration-700 group-hover:translate-x-[-14%]"
          style={{
            background: `repeating-radial-gradient(circle at 50% 50%, rgba(0,0,0,0.5) 0 2px, transparent 2px 5px), radial-gradient(circle, ${s.accent}22 30%, #0d0704 31%)`,
            boxShadow: '0 0 14px rgba(0,0,0,0.7)',
          }}
        >
          <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: s.accent }} />
        </div>
        <Disc3 className="relative mb-2 h-6 w-6" style={{ color: s.accent }} aria-hidden="true" />
        <p className="relative text-center font-ruqaa text-base sm:text-lg leading-snug" style={{ color: s.accent }}>
          {isAr ? record.titleAr : record.titleEn}
        </p>
      </div>
      {/* hand-lettered label strip */}
      <p className="mt-2 text-center font-cairo text-[11px] text-ink/80" style={{ fontStyle: 'italic' }}>
        {isAr ? t.repSongs : t.repSongs}
      </p>
    </motion.button>
  );
}

interface RepertoireProps {
  t: Dict;
  isAr: boolean;
}

export default function Repertoire({ t, isAr }: RepertoireProps) {
  const [open, setOpen] = useState<RepertoireRecord | undefined>(undefined);

  return (
    <section id="repertoire" className="relative py-20 sm:py-28" aria-labelledby="repertoire">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading title={t.repHeading} subtitle={t.repSubheading} />

        {/* wooden shelf of sleeves */}
        <div className="space-y-10">
          {[0, 1].map(shelfIdx => {
            const items = repertoire.slice(shelfIdx * 3, shelfIdx * 3 + 3);
            if (items.length === 0) return null;
            return (
              <div key={shelfIdx} className="relative">
                <div className="flex gap-6 overflow-x-auto no-scrollbar pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible">
                  {items.map(rec => (
                    <Sleeve key={rec.id} record={rec} t={t} isAr={isAr} onOpen={() => setOpen(rec)} />
                  ))}
                </div>
                <div
                  aria-hidden="true"
                  className="mt-1 h-2.5 rounded-b-md shadow-[0_10px_18px_rgba(0,0,0,0.6)]"
                  style={{
                    background:
                      'repeating-linear-gradient(90deg, rgba(96,62,36,0.95) 0 46px, rgba(70,45,26,0.95) 46px 50px)',
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* song list panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={isAr ? open.titleAr : open.titleEn}
          >
            <button
              type="button"
              aria-label={t.bioClose}
              className="absolute inset-0 bg-black/85 backdrop-blur-sm"
              onClick={() => setOpen(undefined)}
            />
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.32, 0.8, 0.3, 1] }}
              className="relative w-full max-w-md rounded-2xl bg-stage-light/95 gold-frame p-6 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
              onClick={e => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setOpen(undefined)}
                aria-label={t.bioClose}
                className="absolute top-3 end-3 rounded-full border border-gold/40 p-1.5 text-gold hover:bg-gold/10 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-3">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-full"
                  style={{ background: eraSleeve[open.era].bg, border: `1px solid ${eraSleeve[open.era].accent}` }}
                >
                  <Disc3 className="h-5 w-5" style={{ color: eraSleeve[open.era].accent }} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-ruqaa text-xl text-gold leading-snug">{isAr ? open.titleAr : open.titleEn}</h3>
                  <p className="font-cairo text-xs text-cream/60">{t[eraKeys[open.era]]}</p>
                </div>
              </div>
              <ul className="mt-5 max-h-[50vh] space-y-1 overflow-y-auto pe-1">
                {(isAr ? open.songsAr : open.songsEn).map((song, i) => (
                  <motion.li
                    key={`${song}-${i}`}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.35 }}
                    className="flex items-center gap-3 rounded-md border border-gold/15 bg-black/25 px-3 py-2"
                  >
                    <span className="font-cairo text-[10px] text-gold/70" dir="ltr">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-amiri text-base text-cream/85">{song}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
