import { useState, useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { Dict } from '../i18n/dictionaries';
import SectionHeading from './SectionHeading';
import { reveal } from '../hooks/useReveal';

interface Frame {
  id: number;
  captionAr: string;
  captionEn: string;
  scene: string;
  rotate: number;
}

const frames: Frame[] = [
  { id: 1, captionAr: 'ليلة الافتتاح — دار الأوبرا', captionEn: 'Opening night — Opera House', scene: 'linear-gradient(160deg,#6a1224,#1d0f0a 70%)', rotate: -2.5 },
  { id: 2, captionAr: 'بروفة الصف الأول', captionEn: 'First row rehearsal', scene: 'linear-gradient(160deg,#8a6a3a,#241409 70%)', rotate: 1.8 },
  { id: 3, captionAr: 'بين الموشحات', captionEn: 'Between the Muwashshahat', scene: 'linear-gradient(160deg,#3a5a2e,#120a08 70%)', rotate: -1.2 },
  { id: 4, captionAr: 'أضواء رمضان', captionEn: 'Ramadan lights', scene: 'linear-gradient(160deg,#2e4a5a,#120a08 70%)', rotate: 2.4 },
  { id: 5, captionAr: 'جولة الإسكندرية', captionEn: 'Alexandria tour', scene: 'linear-gradient(160deg,#8a4a2e,#1d0f0a 70%)', rotate: -2 },
  { id: 6, captionAr: 'أجراس العودة', captionEn: 'Bells of return', scene: 'linear-gradient(160deg,#5a0f1e,#241409 70%)', rotate: 1.5 },
];

interface LightboxProps {
  frame: Frame | undefined;
  t: Dict;
  onClose: () => void;
}

function Lightbox({ frame, t, onClose }: LightboxProps) {
  useEffect(() => {
    if (!frame) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [frame, onClose]);

  return (
    <AnimatePresence>
      {frame && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={frame.captionAr}
        >
          <button type="button" aria-label={t.bioClose} className="absolute inset-0 bg-black/90" onClick={onClose} />
          <motion.figure
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="relative max-w-2xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="paper rounded-sm p-4 shadow-[0_30px_80px_rgba(0,0,0,0.8)]">
              <div className="flex aspect-[4/3] items-center justify-center rounded-sm bg-stage">
                <span className="font-ruqaa text-2xl text-gold/60">{frame.captionAr}</span>
              </div>
              <figcaption className="mt-3 text-center font-amiri text-lg text-ink">{frame.captionAr}</figcaption>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.bioClose}
              className="absolute -top-4 -end-4 rounded-full border border-gold bg-stage p-2 text-gold hover:bg-velvet transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface GalleryProps {
  t: Dict;
}

export default function Gallery({ t }: GalleryProps) {
  const [open, setOpen] = useState<Frame | undefined>(undefined);
  const close = useCallback(() => setOpen(undefined), []);

  return (
    <section id="gallery" className="relative py-20 sm:py-28" aria-labelledby="gallery">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title={t.galHeading} subtitle={t.galSubheading} />
        <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
          {frames.map((f, i) => (
            <motion.button
              key={f.id}
              type="button"
              {...reveal(i * 0.07)}
              onClick={() => setOpen(f)}
              className="paper w-44 sm:w-52 rounded-sm p-3 pb-4 shadow-[0_14px_40px_rgba(0,0,0,0.6)] transition-transform duration-500 hover:scale-105 hover:rotate-0"
              style={{ rotate: `${f.rotate}deg` }}
              aria-label={f.captionAr}
            >
              <div
                className="flex aspect-square items-center justify-center rounded-sm bg-stage sepia-[0.6] contrast-125"
                style={{ background: f.scene }}
              >
                <span className="font-ruqaa text-xl text-gold/50" aria-hidden="true">✦</span>
              </div>
              <p className="mt-2 font-amiri text-sm text-ink">{f.captionAr}</p>
            </motion.button>
          ))}
        </div>
      </div>
      <Lightbox frame={open} t={t} onClose={close} />
    </section>
  );
}
