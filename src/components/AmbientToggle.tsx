import { Music } from 'lucide-react';
import type { Dict } from '../i18n/dictionaries';

interface AmbientToggleProps {
  t: Dict;
}

export default function AmbientToggle({ t }: AmbientToggleProps) {
  return (
    <button
      type="button"
      aria-label={t.ambientLabel}
      title={t.ambientLabel}
      onClick={e => e.preventDefault()}
      className="flex items-center gap-2 rounded-full border border-gold/40 p-2 text-gold/70 cursor-pointer
        hover:text-gold hover:border-gold transition-colors"
    >
      <Music className="w-4 h-4" />
      <span className="hidden lg:inline text-xs font-cairo">{t.ambientLabel}</span>
      <span className="w-2 h-2 rounded-full bg-sepia/60" aria-hidden="true" />
    </button>
  );
}
