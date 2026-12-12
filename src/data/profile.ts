// ─────────────────────────────────────────────────────────────
// Хувийн мэдээлэл, холбоо барих. Энд солиход сайт болон CV хоёуланд нь шинэчлэгдэнэ.
// Personal details and contacts, used by both the site and the CV.
// ─────────────────────────────────────────────────────────────
import type { Text } from './types';

export const profile = {
  name: { mn: 'Батбаяр Цэрэнтогтох', en: 'Tserentogtokh Batbayar' } as Text,
  shortName: { mn: 'Б. Цэрэнтогтох', en: 'Tserentogtokh B.' } as Text,
  url: 'https://tserentogtokh.dev/',
  email: 'tserentogtoh1119@gmail.com',
  /** The first number is the main one (shown alone in a few places). */
  phones: [
    { tel: '+97686230993', short: '8623 0993', long: '+976 8623 0993' },
    { tel: '+97680864846', short: '8086 4846', long: '+976 8086 4846' },
  ],
  github: 'https://github.com/Tserentogtokh-B',
  githubShort: 'github.com/Tserentogtokh-B',
  city: { mn: 'Улаанбаатар', en: 'Ulaanbaatar' } as Text,
};

export type QuickFact =
  | { label: Text; value: Text; ok?: boolean; cvValue?: Text }
  | 'phone' // filled in from `profile.phones`
  | 'email'; // filled in from `profile.email` (the CV leaves it out)

/** "Миний тухай" хэсгийн жагсаалт / the quick-facts list next to "About". */
export const quickFacts: QuickFact[] = [
  { label: { mn: 'Албан тушаал', en: 'Role' }, value: { mn: 'Backend хөгжүүлэгч', en: 'Backend developer' } },
  { label: { mn: 'Ажиллах боломж', en: 'Availability' }, value: { mn: 'Бүтэн цаг', en: 'Full-time' }, ok: true },
  { label: { mn: 'Төгсөлт', en: 'Graduation' }, value: { mn: '2027 оны хавар', en: 'Spring 2027' } },
  {
    label: { mn: 'Байршил', en: 'Location' },
    value: { mn: 'Баянгол дүүрэг, Улаанбаатар', en: 'Bayangol, Ulaanbaatar' },
    cvValue: { mn: 'Баянгол дүүрэг, УБ', en: 'Bayangol, Ulaanbaatar' },
  },
  'phone',
  'email',
  { label: { mn: 'Жолооны үнэмлэх', en: 'Driving licence' }, value: { mn: 'B ангилал', en: 'Category B' } },
];
