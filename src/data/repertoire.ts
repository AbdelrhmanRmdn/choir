import type { Dict } from '../i18n/dictionaries';

export interface RepertoireRecord {
  id: number;
  era: 'ummKulthum' | 'abdelHalim' | 'goldenAge' | 'muwashshahat' | 'patrioticFolk';
  titleAr: string;
  titleEn: string;
  songsAr: string[];
  songsEn: string[];
}

export const repertoire: RepertoireRecord[] = [
  {
    id: 1,
    era: 'ummKulthum',
    titleAr: 'عصر أم كلثوم (كوكب الشرق)',
    titleEn: 'The Era of Umm Kulthum',
    songsAr: ['الأطلال', 'رباعيات الخيام', 'إنت عمري', 'ألف ليلة وليلة', 'ألف ليلة وليلة (مقطع القبلة الأخيرة)', 'سيرة الحب'],
    songsEn: ['Al-Atlal', 'Rubaiyat Al-Khayyam', 'Enta Omri', 'Alf Leila Wa Leila', 'Sirat El-Hob'],
  },
  {
    id: 2,
    era: 'abdelHalim',
    titleAr: 'عصر عبد الحليم حافظ (العندليب الأسمر)',
    titleEn: 'The Era of Abdel Halim Hafez',
    songsAr: ['أهو ده اللي صار', 'عبور', 'سواق الحانة', 'طبعاً حبيبي', 'نبيت على إيه'],
    songsEn: ['Ahw Da Eli Sar', 'Abour', 'Sawwah', 'Touba', 'Nabit Aala Eih'],
  },
  {
    id: 3,
    era: 'goldenAge',
    titleAr: 'أغاني الزمن الجميل',
    titleEn: 'Golden Age Classics',
    songsAr: ['يا مصر قولي', 'الحبيب المجهول', 'بعدك لا يساوي', 'ليه خليتني أحبك', 'يا وابور'],
    songsEn: ['Ya Masrooli', 'El Habib El Maghoul', 'Baadak La Yosawa', 'Leih Khallitni Ahebak'],
  },
  {
    id: 4,
    era: 'muwashshahat',
    titleAr: 'موشحات وطرب',
    titleEn: 'Muwashshahat and Tarab',
    songsAr: ['قدك المياس', 'لما بدا يتثنى', 'أنا لغيرك لا أذكار', 'جايتني', 'إنت الحياة'],
    songsEn: ['Qadak Al-Mayyas', 'Lamma Bada Yatathanna', 'Ana Laghairak La Athkar', 'Jaytakni'],
  },
  {
    id: 5,
    era: 'patrioticFolk',
    titleAr: 'وطنيات وفلكلور',
    titleEn: 'Patriotic and Folk Songs',
    songsAr: ['بلدي يا حبيبي', 'الوقيفة على النيل', 'أنا هو أنا', 'يا ميدان يا حورة'],
    songsEn: ['Baladi Ya Habibi', 'El Waqifa Ala El Nil', 'Ana Howa Ana', 'Ya Maidan'],
  },
];

export const eraKeys: Record<RepertoireRecord['era'], keyof Dict> = {
  ummKulthum: 'eraUmmKulthum',
  abdelHalim: 'eraAbdelHalim',
  goldenAge: 'eraGoldenAge',
  muwashshahat: 'eraMuwashshahat',
  patrioticFolk: 'eraPatrioticFolk',
};
