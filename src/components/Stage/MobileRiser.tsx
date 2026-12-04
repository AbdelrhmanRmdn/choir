import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { members } from '../../data/members';
import type { Dict } from '../../i18n/dictionaries';
import MemberCard from './MemberCard';

interface MobileRiserProps {
  onSelect: (id: number) => void;
  t: Dict;
  isAr: boolean;
  roles: Record<number, string>;
}

export default function MobileRiser({ t, isAr, roles }: MobileRiserProps) {
  const [member, setMember] = useState(members[0]);
  const [sheetOpen, setSheetOpen] = useState(false);

  const step = (dir: 1 | -1) => {
    setMember(prev => {
      const idx = members.findIndex(m => m.id === prev.id);
      return members[(idx + dir + members.length) % members.length];
    });
  };

  useEffect(() => {
    if (!sheetOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSheetOpen(false);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sheetOpen]);

  return (
    <>
      <motion.ul
        className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory px-4 py-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        {members.map(m => (
          <li key={m.id} className="snap-center shrink-0">
            <motion.button
              type="button"
              onClick={() => {
                setMember(m);
                setSheetOpen(true);
              }}
              whileTap={{ scale: 0.95 }}
              className="flex w-36 flex-col items-center gap-2 rounded-xl bg-stage-light/60 p-3 border border-gold/25"
              aria-label={isAr ? m.nameAr : m.nameEn}
            >
              <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-gold/60 bg-gradient-to-b from-[#3d2417] to-[#241409]">
                <StageAvatar voice={m.voiceType} />
              </div>
              <span className="font-ruqaa text-sm text-gold text-center leading-tight">{isAr ? m.nameAr : m.nameEn}</span>
              <span className="font-cairo text-[10px] text-cream/60">{roles[m.id]}</span>
            </motion.button>
          </li>
        ))}
      </motion.ul>

      {/* Full-screen bottom sheet */}
      <motion.div
        className="fixed inset-x-0 bottom-0 top-10 z-50 md:hidden"
        initial={{ y: '100%' }}
        animate={{ y: sheetOpen ? 0 : '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 220 }}
        role="dialog"
        aria-modal="true"
        aria-hidden={!sheetOpen}
        style={{ pointerEvents: sheetOpen ? 'auto' : 'none' }}
      >
        <div className="h-full overflow-y-auto bg-stage/95 backdrop-blur-md rounded-t-3xl border-t-2 border-gold/50 p-5">
          <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-gold/50" aria-hidden="true" />
          <MemberCard
            member={member}
            t={t}
            isAr={isAr}
            roleLabel={roles[member.id] ?? t.roleMember}
            onClose={() => setSheetOpen(false)}
            onPrev={() => step(-1)}
            onNext={() => step(1)}
          />
        </div>
      </motion.div>
    </>
  );
}

export function StageAvatar({ voice }: { voice: 'soprano' | 'alto' | 'tenor' | 'bass' }) {
  const grad =
    voice === 'soprano' ? '#e8c97d' :
    voice === 'alto' ? '#c99a55' :
    voice === 'tenor' ? '#a87a3f' : '#8a5f30';
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <circle cx="32" cy="20" r="9" fill={grad} />
      <path d="M32 30 c-11 0 -16 9 -16 18 v10 h32 v-10 c0 -9 -5 -18 -16 -18z" fill={grad} />
    </svg>
  );
}
