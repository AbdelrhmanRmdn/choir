import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { members } from '../../data/members';
import type { useLanguage } from '../../i18n/useLanguage';
import { useRoles } from '../../hooks/useRoles';
import MemberCard from './MemberCard';
import StageRiser from './StageRiser';
import MobileRiser from './MobileRiser';

interface StageProps {
  i18n: ReturnType<typeof useLanguage>;
}

export default function Stage({ i18n }: StageProps) {
  const { t, isRtl } = i18n;
  const isAr = isRtl;
  const roles = useRoles(t);
  const [selected, setSelected] = useState<number | undefined>(undefined);
  const member = selected != null ? members.find(m => m.id === selected) : undefined;

  const close = useCallback(() => setSelected(undefined), []);
  const step = useCallback(
    (dir: 1 | -1) => {
      if (selected == null) return;
      const idx = members.findIndex(m => m.id === selected);
      const next = members[(idx + dir + members.length) % members.length];
      setSelected(next.id);
    },
    [selected],
  );

  useEffect(() => {
    if (member == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [member, close, step]);

  return (
    <section id="stage" className="relative py-20 sm:py-28" aria-labelledby="stage-h">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 id="stage-h" className="font-ruqaa text-3xl sm:text-4xl lg:text-5xl text-gold">{t.stageHeading}</h2>
          <p className="mt-3 font-cairo text-sm text-cream/60">{t.stageSubheading}</p>
          <p className="mt-1 font-cairo text-xs text-cream/40">{t.stageHint}</p>
        </div>

        <div className="hidden md:block">
          <StageRiser selectedId={selected} onSelect={setSelected} t={t} isAr={isAr} roles={roles} />
        </div>
        <div className="md:hidden">
          <MobileRiser onSelect={id => { setSelected(id); }} t={t} isAr={isAr} roles={roles} />
        </div>

        <AnimatePresence>
          {member && (
            <motion.div
              key="overlay"
              className="fixed inset-0 z-[60] hidden md:flex items-center justify-center p-4 sm:p-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <button
                type="button"
                aria-label={t.bioClose}
                className="absolute inset-0 bg-black/85 backdrop-blur-sm cursor-default"
                onClick={close}
              />
              <div className="relative w-full max-w-3xl" onClick={e => e.stopPropagation()}>
                <MemberCard
                  member={member}
                  t={t}
                  isAr={isAr}
                  roleLabel={roles[member.id] ?? t.roleMember}
                  onClose={close}
                  onPrev={() => step(-1)}
                  onNext={() => step(1)}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
