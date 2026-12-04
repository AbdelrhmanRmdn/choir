import { Instagram, Facebook, Youtube, Music2, MapPin, Phone, Mail } from 'lucide-react';
import type { Dict } from '../i18n/dictionaries';
import OrnamentDivider from './OrnamentDivider';

const socials = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
  { icon: Music2, label: 'TikTok', href: '#' },
];

interface FooterProps {
  t: Dict;
}

export default function Footer({ t }: FooterProps) {
  return (
    <footer className="relative velvet border-t-2 border-gold/40 py-14" aria-label="Footer">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="font-ruqaa text-2xl text-gold">{t.choirNameAr}</h3>
            <p className="mt-3 font-amiri text-cream/70">{t.footerTagline}</p>
          </div>

          <div>
            <h4 className="font-cairo font-bold text-gold/90 mb-3">{t.footerContact}</h4>
            <ul className="space-y-2 font-cairo text-sm text-cream/75">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold/70" aria-hidden="true" />
                {t.footerAddr}
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gold/70" aria-hidden="true" />
                <span dir="ltr">{t.footerPhone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold/70" aria-hidden="true" />
                {t.footerEmail}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-cairo font-bold text-gold/90 mb-3">{t.footerFollow}</h4>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold transition-all duration-300 hover:bg-gold hover:text-stage hover:shadow-[0_0_18px_rgba(201,162,74,0.5)]"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <OrnamentDivider />

        <p className="text-center font-cairo text-xs text-cream/40">
          © {new Date().getFullYear()} {t.choirNameAr} — {t.footerRights} · {t.credits}
        </p>
      </div>
    </footer>
  );
}
