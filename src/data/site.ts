import choirHeroPlaceholder from '../assets/choir-hero.svg';

// To use your real photo: drop it in src/assets and import it here, e.g.
//   import realPhoto from '../assets/choir-hero.jpg';
//   export const HERO_IMAGE: string = realPhoto;
export const HERO_IMAGE: string = choirHeroPlaceholder;

// Toggle between the warm sepia treatment ('sepia') and the original colors ('original').
export type HeroTone = 'sepia' | 'original';
export const heroTone: HeroTone = 'sepia';

// Tagline ideas — the first is shown in the hero; the rest are kept here for later use.
export const taglines = [
  { ar: 'نغني الزمن الجميل... كما كان', en: 'We sing the golden age... as it was' },
  { ar: 'حيث يعيش زمن الطرب الأصيل', en: 'Where the golden age of Arabic music lives on' },
];

// Placeholder for the founding year — shown in the About section.
export const foundingYear = '{FOUNDING_YEAR}';

export const maestro = {
  nameAr: 'المايستو [اسم المايستو]',
  nameEn: 'Maestro [MAESTRO NAME]',
  roleAr: 'المايستو وقائد الفرقة',
  roleEn: 'The Maestro & Conductor',
  bioAr: 'مايستو وقائد الفرقة وعاشق للموسيقى العربية الأصيلة. يقود كورال التذوق في رحلته لإحياء أغاني الزمن الجميل، ويؤمن أن كل صوت في الفرقة نغمة من نغمات تراثٍ لا يشيخ.',
  bioEn: 'A maestro, conductor and devotee of authentic Arabic music. He leads Al-Tazawwuq Choir on its journey to revive the songs of the golden age, believing every voice in the choir is a note in a heritage that never grows old.',
};

export function plaqueText(isAr: boolean, choirName: string): string {
  return isAr ? `${maestro.nameAr} وفرقة ${choirName}` : `${maestro.nameEn} and the ${choirName}`;
}
