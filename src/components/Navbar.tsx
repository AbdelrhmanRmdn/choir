import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, Music } from 'lucide-react';
import type { useLanguage } from '../i18n/useLanguage';
import AmbientToggle from './AmbientToggle';

const sections = [
  { id: 'about', key: 'navAbout' },
  { id: 'stage', key: 'navStage' },
  { id: 'repertoire', key: 'navRepertoire' },
  { id: 'concerts', key: 'navConcerts' },
  { id: 'gallery', key: 'navGallery' },
  { id: 'join', key: 'navJoin' },
] as const;

interface NavbarProps {
  i18n: ReturnType<typeof useLanguage>;
}

export default function Navbar({ i18n }: NavbarProps) {
  const { t, toggle } = i18n;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-stage/95 backdrop-blur-md shadow-[0_2px_24px_rgba(0,0,0,0.6)] border-b border-gold/20' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 h-16" aria-label="Main">
        <a href="#top" className="flex items-center gap-2 text-gold">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/60 bg-velvet">
            <Music className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-ruqaa text-lg sm:text-xl leading-none">{t.choirNameAr}</span>
        </a>

        <ul className="hidden lg:flex items-center gap-6">
          {sections.map(s => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="font-cairo text-sm text-cream/80 hover:text-gold transition-colors duration-300"
              >
                {t[s.key]}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <AmbientToggle t={t} />
          <button
            type="button"
            onClick={toggle}
            aria-label="Switch language"
            className="flex items-center gap-1.5 rounded-full border border-gold/40 px-3 py-1.5 font-cairo text-sm text-gold hover:bg-gold/10 transition-colors"
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
            {t.langToggle}
          </button>
          <button
            type="button"
            onClick={() => setOpen(o => !o)}
            aria-label={open ? t.bioClose : 'Menu'}
            aria-expanded={open}
            className="lg:hidden text-gold p-2"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden bg-stage/95 border-b border-gold/20 px-6"
          >
            {sections.map(s => (
              <li key={s.id} className="border-b border-gold/10 last:border-0">
                <a
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-cairo text-cream/85 hover:text-gold transition-colors"
                >
                  {t[s.key]}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
