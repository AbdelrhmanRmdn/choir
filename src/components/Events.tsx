import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Ticket } from 'lucide-react';
import { events } from '../data/events';
import type { Dict } from '../i18n/dictionaries';
import SectionHeading from './SectionHeading';
import { reveal } from '../hooks/useReveal';

function fmtDate(iso: string, lang: string) {
  return new Date(iso).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

interface TicketCardProps {
  ev: typeof events[number];
  t: Dict;
  lang: string;
  index: number;
}

function TicketCard({ ev, t, lang, index }: TicketCardProps) {
  const d = new Date(ev.date);
  const day = d.getDate();
  const month = d.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-GB', { month: 'short' });
  return (
    <motion.article
      {...reveal(index * 0.08)}
      className="relative flex overflow-hidden rounded-lg bg-paper text-ink shadow-[0_14px_40px_rgba(0,0,0,0.55)]"
      style={{
        WebkitMaskImage:
          'radial-gradient(circle 10px at 0 50%, transparent 98%, #000 100%), radial-gradient(circle 10px at 100% 50%, transparent 98%, #000 100%)',
        maskComposite: 'intersect',
      }}
    >
      <div className="flex w-20 sm:w-24 shrink-0 flex-col items-center justify-center gap-1 border-e-2 border-dashed border-sepia/50 bg-[#e8d5a4] p-3">
        <span className="font-playfair text-3xl font-bold text-velvet" dir="ltr">{day}</span>
        <span className="font-cairo text-xs text-sepia">{month}</span>
        <span className="font-cairo text-[10px] text-sepia/70" dir="ltr">{d.getFullYear()}</span>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-1.5 p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <Ticket className="h-4 w-4 text-velvet" aria-hidden="true" />
          <h3 className="font-cairo font-bold text-ink text-sm sm:text-base">{ev.venueAr}</h3>
        </div>
        <p className="flex items-center gap-2 font-cairo text-xs text-sepia">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {ev.cityAr}
          <Clock className="ms-2 h-3.5 w-3.5" aria-hidden="true" />
          {t.evTimePrefix} <span dir="ltr">{ev.time}</span>
        </p>
        <div className="mt-1 flex items-center justify-between">
          <span
            className={`rounded-full px-3 py-0.5 font-cairo text-[10px] ${
              ev.upcoming ? 'bg-success/15 text-success' : 'bg-sepia/15 text-sepia'
            }`}
          >
            {ev.upcoming ? t.evUpcoming : t.evPast}
          </span>
          <button
            type="button"
            className="rounded-full border border-velvet/60 px-4 py-1 font-cairo text-xs text-velvet transition-colors hover:bg-velvet hover:text-cream"
          >
            {ev.upcoming ? t.evDetails : t.evSoldOut}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

interface EventsProps {
  t: Dict;
  lang: string;
}

export default function Events({ t, lang }: EventsProps) {
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');
  const list = events.filter(e => (tab === 'upcoming' ? e.upcoming : !e.upcoming));

  return (
    <section id="concerts" className="relative py-20 sm:py-28" aria-labelledby="concerts">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading title={t.evHeading} subtitle={t.evSubheading} />
        <div className="mb-8 flex justify-center gap-2">
          {(['upcoming', 'past'] as const).map(k => (
            <button
              key={k}
              type="button"
              onClick={() => setTab(k)}
              aria-pressed={tab === k}
              className={`rounded-full px-6 py-2 font-cairo text-sm transition-all duration-300 ${
                tab === k
                  ? 'bg-gold text-stage shadow-[0_0_20px_rgba(201,162,74,0.4)]'
                  : 'border border-gold/40 text-gold/80 hover:bg-gold/10'
              }`}
            >
              {t[k === 'upcoming' ? 'evUpcoming' : 'evPast']}
            </button>
          ))}
        </div>
        <div className="space-y-5">
          {list.map((ev, i) => (
            <TicketCard key={ev.id} ev={ev} t={t} lang={lang} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
