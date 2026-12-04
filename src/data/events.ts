export interface ConcertEvent {
  id: number;
  date: string;
  time: string;
  venueAr: string;
  venueEn: string;
  cityAr: string;
  cityEn: string;
  upcoming: boolean;
}

export const events: ConcertEvent[] = [
  { id: 1, date: '2026-12-19', time: '20:00', venueAr: 'دار الأوبرا المصرية – قاعة الكبرى', venueEn: 'Egyptian Opera House – Main Hall', cityAr: 'القاهرة', cityEn: 'Cairo', upcoming: true },
  { id: 2, date: '2027-01-16', time: '19:30', venueAr: 'مسرح رويال الحرية', venueEn: 'Royal Freedom Theatre', cityAr: 'الإسكندرية', cityEn: 'Alexandria', upcoming: true },
  { id: 3, date: '2027-02-27', time: '20:00', venueAr: 'مهرجان الموسيقى العربية', venueEn: 'Arab Music Festival', cityAr: 'القاهرة', cityEn: 'Cairo', upcoming: true },
  { id: 4, date: '2026-04-11', time: '20:00', venueAr: 'مسرح بيبسي الحرية', venueEn: 'Liberty Theatre', cityAr: 'المنصورة', cityEn: 'Mansoura', upcoming: false },
  { id: 5, date: '2025-12-21', time: '19:00', venueAr: 'دار الأوبرا – قاعة الصغيرة', venueEn: 'Opera House – Small Hall', cityAr: 'القاهرة', cityEn: 'Cairo', upcoming: false },
  { id: 6, date: '2025-06-14', time: '21:00', venueAr: 'ليالي التراث – قلعة صلاح الدين', venueEn: 'Heritage Nights – Citadel of Saladin', cityAr: 'القاهرة', cityEn: 'Cairo', upcoming: false },
];
