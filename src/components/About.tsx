import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import type { Dict } from '../i18n/dictionaries';
import SectionHeading from './SectionHeading';
import { reveal } from '../hooks/useReveal';

function Counter({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setValue(target);
      return;
    }
    const duration = 1900;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, reduce]);

  return (
    <div ref={ref} className="flex flex-col items-center">
      <div className="relative w-full rounded-xl border-2 border-gold/60 bg-stage-light px-4 py-6 text-center shadow-[inset_0_0_30px_rgba(0,0,0,0.7)]">
        <div className="absolute inset-x-3 top-1.5 flex justify-between" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="bulb" style={{ animationDelay: `${i * 0.35}s`, transform: 'scale(0.6)' }} />
          ))}
        </div>
        <div className="pt-3 font-ruqaa text-4xl sm:text-5xl text-gold tabular-nums" dir="ltr">
          {value.toLocaleString('en-US')}
          <span className="text-lg text-gold/70">{suffix}</span>
        </div>
        <div className="mt-2 font-cairo text-xs sm:text-sm text-cream/70">{label}</div>
      </div>
    </div>
  );
}

interface AboutProps {
  t: Dict;
}

export default function About({ t }: AboutProps) {
  return (
    <section id="about" className="relative py-20 sm:py-28" aria-labelledby="about-h">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title={t.aboutHeading} subtitle={t.aboutSubheading} />
        <motion.div {...reveal(0.1)} className="paper relative rounded-lg p-6 sm:p-10 lg:p-14 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-3 border border-sepia/40 rounded" />
          <span aria-hidden="true" className="absolute -top-1 start-6 text-4xl text-gold">❝</span>
          <div className="relative space-y-5 text-ink text-base sm:text-lg" style={{ fontFamily: 'Amiri, Lora, serif', lineHeight: 1.9 }}>
            <p>{t.aboutBody1}</p>
            <p>{t.aboutBody2}</p>
            <p>{t.aboutBody3}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3" dir="ltr">
            <Counter target={18} suffix={` ${t.statPerYear}`} label={t.statYears} />
            <Counter target={140} suffix={` ${t.statPerConcerts}`} label={t.statConcerts} />
            <Counter target={62} suffix={` ${t.statPerMembers}`} label={t.statMembers} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
