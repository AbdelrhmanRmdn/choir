import { motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Music4, Quote } from 'lucide-react';
import type { Member } from '../../data/members';
import type { Dict } from '../../i18n/dictionaries';
import { voiceLabels } from '../../i18n/dictionaries';
import { stageEasing } from '../../hooks/useReveal';

interface MemberCardProps {
  member: Member;
  t: Dict;
  isAr: boolean;
  roleLabel: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function MemberCard({ member, t, isAr, roleLabel, onClose, onPrev, onNext }: MemberCardProps) {
  return (
    <motion.div
      className="relative z-30 mx-auto w-full max-w-3xl rounded-2xl bg-stage-light/95 backdrop-blur-md gold-frame p-5 sm:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 40, scale: 0.96 }}
      transition={{ duration: 0.5, ease: stageEasing }}
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? member.nameAr : member.nameEn}
    >
      <div className="absolute -top-3 inset-x-6 flex justify-between" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className="bulb" style={{ animationDelay: `${i * 0.3}s` }} />
        ))}
      </div>

      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 rounded-full border-2 border-gold/70 bg-gradient-to-b from-[#3d2417] to-[#241409] overflow-hidden">
            <MemberSilhouette voiceType={member.voiceType} />
          </div>
          <div>
            <h3 className="font-ruqaa text-2xl sm:text-3xl text-gold leading-snug">{isAr ? member.nameAr : member.nameEn}</h3>
            <p className="mt-1 font-cairo text-sm text-cream/70">
              {roleLabel} · {t[voiceLabels[member.voiceType]]}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onPrev} aria-label={t.bioPrev} className="rounded-full border border-gold/40 p-2 text-gold hover:bg-gold/10 transition-colors">
            <ChevronLeft className="h-4 w-4 rtl:rotate-0 ltr:rotate-180" />
          </button>
          <button onClick={onNext} aria-label={t.bioNext} className="rounded-full border border-gold/40 p-2 text-gold hover:bg-gold/10 transition-colors">
            <ChevronRight className="h-4 w-4 rtl:rotate-0 ltr:rotate-180" />
          </button>
          <button onClick={onClose} aria-label={t.bioClose} className="rounded-full border border-gold/40 p-2 text-gold hover:bg-error/30 hover:border-error transition-colors">
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-6 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="font-amiri text-base sm:text-lg leading-relaxed text-cream/85">{isAr ? member.bioAr : member.bioEn}</p>

          <div className="mt-5 rounded-lg border border-gold/30 bg-black/30 p-4">
            <div className="flex items-center gap-2 text-gold font-cairo text-xs mb-2">
              <Music4 className="h-4 w-4" aria-hidden="true" />
              {t.bioFavPiece}
            </div>
            <p className="font-amiri text-cream/90">{member.favoritePiece}</p>
            <div className="mt-3 flex gap-2 text-gold/80">
              <Quote className="h-4 w-4 shrink-0" aria-hidden="true" />
              <p className="font-amiri italic text-sm text-cream/70">{member.quote}</p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="mb-3 font-cairo text-sm tracking-wide text-gold/90 border-b border-gold/25 pb-2">
            {t.bioTimeline}
          </h4>
          <ol className="relative space-y-4">
            <span aria-hidden="true" className="absolute top-1 bottom-1 start-0 border-s border-gold/30" />
            {member.timeline.map((item, i) => (
              <motion.li
                key={`${item.year}-${i}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.45 }}
                className="relative ps-4"
              >
                <span aria-hidden="true" className="absolute top-1.5 start-[-3.5px] h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_6px_rgba(201,162,74,0.9)]" />
                <span className="font-cairo text-xs font-bold text-gold" dir="ltr">{item.year}</span>
                <p className="font-amiri text-sm text-cream/80 leading-snug">{isAr ? item.textAr : item.textEn}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </motion.div>
  );
}

function MemberSilhouette({ voiceType }: { voiceType: Member['voiceType'] }) {
  const grad =
    voiceType === 'soprano' ? '#e8c97d' :
    voiceType === 'alto' ? '#c99a55' :
    voiceType === 'tenor' ? '#a87a3f' : '#8a5f30';
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <circle cx="32" cy="20" r="9" fill={grad} />
      <path d="M32 30 c-11 0 -16 9 -16 18 v10 h32 v-10 c0 -9 -5 -18 -16 -18z" fill={grad} />
      <circle cx="32" cy="20" r="9" fill="none" stroke="rgba(201,162,74,0.5)" strokeWidth="1" />
    </svg>
  );
}
