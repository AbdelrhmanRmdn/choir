import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Send, User, Phone, Mic2, MessageSquare, Cake } from 'lucide-react';
import type { VoiceType } from '../data/members';
import type { Dict } from '../i18n/dictionaries';
import { voiceLabels } from '../i18n/dictionaries';
import SectionHeading from './SectionHeading';
import { reveal } from '../hooks/useReveal';
import { CURTAIN_EVENT } from './GlobalCurtains';

interface FormState {
  name: string;
  age: string;
  voice: VoiceType | '';
  phone: string;
  message: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

interface JoinFormProps {
  t: Dict;
}

export default function JoinForm({ t }: JoinFormProps) {
  const [form, setForm] = useState<FormState>({ name: '', age: '', voice: '', phone: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const validate = (): Errors => {
    const errs: Errors = {};
    if (form.name.trim().length < 2) errs.name = t.errName;
    const age = Number(form.age);
    if (!form.age || Number.isNaN(age) || age < 15 || age > 70) errs.age = t.errAge;
    if (!/^[+\d][\d\s-]{6,}$/.test(form.phone.trim())) errs.phone = t.errPhone;
    if (!form.voice) errs.voice = t.errVoice;
    return errs;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      window.dispatchEvent(new Event(CURTAIN_EVENT));
    }
  };

  const inputCls =
    'w-full rounded-md border border-ink/25 bg-[#faf3e0] px-3 py-2.5 font-cairo text-ink placeholder:text-sepia/60 focus:border-velvet focus:outline-none transition-colors';

  return (
    <section id="join" className="relative py-20 sm:py-28" aria-labelledby="join">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <SectionHeading title={t.joinHeading} subtitle={t.joinSubheading} />

        <motion.div {...reveal(0.1)} className="paper relative rounded-lg p-6 sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-3 border border-sepia/40 rounded" />
          <h3 className="relative mb-6 text-center font-ruqaa text-2xl text-velvet">★ {t.joinSubheading} ★</h3>

          <form onSubmit={onSubmit} noValidate className="relative space-y-4">
            <div>
              <label htmlFor="jf-name" className="mb-1 flex items-center gap-1.5 font-cairo text-xs font-bold text-ink">
                <User className="h-3.5 w-3.5" aria-hidden="true" />{t.joinName}
              </label>
              <input id="jf-name" className={inputCls} placeholder={t.joinNamePh} value={form.name} onChange={set('name')} aria-invalid={!!errors.name} />
              {errors.name && <p role="alert" className="mt-1 font-cairo text-xs text-error">{errors.name}</p>}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="jf-age" className="mb-1 flex items-center gap-1.5 font-cairo text-xs font-bold text-ink">
                  <Cake className="h-3.5 w-3.5" aria-hidden="true" />{t.joinAge}
                </label>
                <input id="jf-age" type="number" inputMode="numeric" className={inputCls} placeholder={t.joinAgePh} value={form.age} onChange={set('age')} aria-invalid={!!errors.age} />
                {errors.age && <p role="alert" className="mt-1 font-cairo text-xs text-error">{errors.age}</p>}
              </div>
              <div>
                <label htmlFor="jf-voice" className="mb-1 flex items-center gap-1.5 font-cairo text-xs font-bold text-ink">
                  <Mic2 className="h-3.5 w-3.5" aria-hidden="true" />{t.joinVoice}
                </label>
                <select id="jf-voice" className={inputCls} value={form.voice} onChange={set('voice')} aria-invalid={!!errors.voice}>
                  <option value="">{t.joinVoicePh}</option>
                  {(['soprano', 'alto', 'tenor', 'bass'] as const).map(v => (
                    <option key={v} value={v}>{t[voiceLabels[v]]}</option>
                  ))}
                </select>
                {errors.voice && <p role="alert" className="mt-1 font-cairo text-xs text-error">{errors.voice}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="jf-phone" className="mb-1 flex items-center gap-1.5 font-cairo text-xs font-bold text-ink">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />{t.joinPhone}
              </label>
              <input id="jf-phone" type="tel" dir="ltr" className={inputCls} placeholder={t.joinPhonePh} value={form.phone} onChange={set('phone')} aria-invalid={!!errors.phone} />
              {errors.phone && <p role="alert" className="mt-1 font-cairo text-xs text-error">{errors.phone}</p>}
            </div>

            <div>
              <label htmlFor="jf-msg" className="mb-1 flex items-center gap-1.5 font-cairo text-xs font-bold text-ink">
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />{t.joinMsg}
              </label>
              <textarea id="jf-msg" rows={3} className={inputCls} placeholder={t.joinMsgPh} value={form.message} onChange={set('message')} />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-md bg-velvet py-3 font-cairo font-bold text-cream shadow-[0_6px_20px_rgba(90,15,30,0.5)] transition-all duration-300 hover:bg-velvet-light hover:shadow-[0_8px_26px_rgba(201,162,74,0.35)]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {t.joinSubmit}
            </button>
          </form>
        </motion.div>
      </div>

      {/* Thank-you card — the global curtains close and reopen behind it */}
      <AnimatePresence>
        {submitted && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-stage/95"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 1.6, duration: 0.6 } }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              className="relative z-10 max-w-md px-6 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
            >
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full gold-frame bg-velvet">
                <span className="font-ruqaa text-2xl text-gold">✦</span>
              </div>
              <h3 className="font-ruqaa text-4xl text-gold">{t.joinThankTitle}</h3>
              <p className="mt-4 font-amiri text-lg text-cream/85">{t.joinThankBody}</p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: '', age: '', voice: '', phone: '', message: '' });
                }}
                className="mt-8 rounded-full border border-gold px-8 py-3 font-cairo text-gold transition-colors hover:bg-gold/10"
              >
                {t.joinThankClose}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
