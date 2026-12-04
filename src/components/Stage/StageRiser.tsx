import { motion } from 'framer-motion';
import { members } from '../../data/members';
import type { Dict } from '../../i18n/dictionaries';
import { voiceLabels } from '../../i18n/dictionaries';
import { stageEasing } from '../../hooks/useReveal';
import { StageAvatar } from './MobileRiser';

interface StageRiserProps {
  selectedId: number | undefined;
  onSelect: (id: number) => void;
  t: Dict;
  isAr: boolean;
  roles: Record<number, string>;
}

interface Slot {
  memberIdx: number;
  row: 0 | 1 | 2;
  scale: number;
  yOffset: number;
}

// Riser layout: back row 3, middle row 3, front row 2 — a choir formation.
const SLOTS: Slot[] = [
  { memberIdx: 0, row: 0, scale: 0.78, yOffset: 0 },
  { memberIdx: 1, row: 0, scale: 0.78, yOffset: 0 },
  { memberIdx: 2, row: 0, scale: 0.78, yOffset: 0 },
  { memberIdx: 3, row: 1, scale: 0.9, yOffset: 46 },
  { memberIdx: 4, row: 1, scale: 0.9, yOffset: 46 },
  { memberIdx: 5, row: 1, scale: 0.9, yOffset: 46 },
  { memberIdx: 6, row: 2, scale: 1.05, yOffset: 96 },
  { memberIdx: 7, row: 2, scale: 1.05, yOffset: 96 },
];

export default function StageRiser({ selectedId, onSelect, t, isAr, roles }: StageRiserProps) {
  return (
    <motion.div
      className="relative overflow-hidden rounded-3xl vignette"
      style={{
        background:
          'radial-gradient(ellipse 90% 70% at 50% 0%, rgba(70,45,20,0.5), transparent 60%), linear-gradient(180deg, #120a08 0%, #1d0f0a 60%, #241409 100%)',
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9 }}
      role="listbox"
      aria-label={t.stageHeading}
    >
      {/* Curtain sides */}
      <div aria-hidden="true" className="absolute inset-y-0 start-0 w-8 sm:w-14 velvet opacity-90 border-e-2 border-gold/40" />
      <div aria-hidden="true" className="absolute inset-y-0 end-0 w-8 sm:w-14 velvet opacity-90 border-s-2 border-gold/40" />

      {/* Spotlights from above */}
      {[20, 50, 80].map((x, i) => (
        <motion.div
          key={x}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 h-[110%] w-40 origin-top"
          style={{
            left: `${x}%`,
            transform: 'translateX(-50%)',
            background:
              'conic-gradient(from 180deg at 50% 0%, transparent 40%, rgba(243,217,138,0.1) 47%, rgba(243,217,138,0.18) 50%, rgba(243,217,138,0.1) 53%, transparent 60%)',
            filter: 'blur(8px)',
          }}
          animate={{ opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.8 }}
        />
      ))}

      {/* Wooden stage floor */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-1/3"
        style={{
          background:
            'repeating-linear-gradient(90deg, rgba(96,62,36,0.85) 0 42px, rgba(70,45,26,0.85) 42px 46px), linear-gradient(180deg, rgba(18,10,8,0) 0%, rgba(30,18,10,0.9) 40%)',
        }}
      />

      <div className="relative flex flex-col items-center justify-end gap-8 px-6 sm:px-16 py-10 sm:py-14 min-h-[460px]">
        {[0, 1, 2].map(row => (
          <ul key={row} className="flex flex-wrap justify-center gap-4 sm:gap-8">
            {SLOTS.filter(s => s.row === row).map(slot => {
              const m = members[slot.memberIdx];
              const isSel = selectedId === m.id;
              const dim = selectedId != null && !isSel;
              return (
                <li key={m.id}>
                  <motion.button
                    type="button"
                    role="option"
                    aria-selected={isSel}
                    aria-label={`${isAr ? m.nameAr : m.nameEn} — ${t[voiceLabels[m.voiceType]]}`}
                    onClick={() => onSelect(m.id)}
                    className="group relative flex w-24 sm:w-32 flex-col items-center"
                    animate={{
                      scale: isSel ? 1.15 : slot.scale,
                      filter: dim ? 'blur(3px) brightness(0.45)' : 'blur(0px) brightness(1)',
                    }}
                    whileHover={{ scale: (isSel ? 1.15 : slot.scale) * 1.08 }}
                    transition={{ duration: 0.55, ease: stageEasing }}
                    style={{ marginTop: slot.yOffset }}
                  >
                    {isSel && (
                      <motion.span
                        aria-hidden="true"
                        layoutId="spotlight-follow"
                        className="pointer-events-none absolute -top-8 h-[180%] w-[150%] rounded-full"
                        style={{
                          background:
                            'radial-gradient(ellipse at 50% 20%, rgba(243,217,138,0.35), transparent 65%)',
                        }}
                        transition={{ duration: 0.55, ease: stageEasing }}
                      />
                    )}
                    <div className="relative h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-full border-2 border-gold/60 bg-gradient-to-b from-[#3d2417] to-[#241409] shadow-[0_6px_18px_rgba(0,0,0,0.6)] transition-shadow duration-500 group-hover:shadow-[0_0_26px_rgba(201,162,74,0.5)]">
                      <StageAvatar voice={m.voiceType} />
                    </div>
                    <span
                      className={`mt-2 rounded-sm border border-gold/40 bg-black/60 px-2 py-0.5 text-center font-cairo text-[10px] sm:text-xs text-gold transition-shadow duration-500 group-hover:shadow-[0_0_12px_rgba(201,162,74,0.6)] ${
                        dim ? 'opacity-50' : ''
                      }`}
                    >
                      {isAr ? m.nameAr : m.nameEn}
                    </span>
                    <span className="mt-0.5 font-cairo text-[9px] sm:text-[10px] text-cream/50">
                      {t[voiceLabels[m.voiceType]]}
                    </span>
                  </motion.button>
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </motion.div>
  );
}
