// ─────────────────────────────────────────────────────────────
// Ажлын туршлага. Шинэ ажил нэмэхдээ доорх блокийг хуулаад дээр нь (хамгийн сүүлийнх эхэнд) нэмнэ.
// Work experience, newest first. Copy a block to add one.
//
// `cv` holds the wording used on the printable CV, where it differs from the site.
// ─────────────────────────────────────────────────────────────
import type { Text } from './types';

export type Job = {
  /** Company or organisation. */
  org: Text;
  role: Text;
  dates: string;
  /** Short line under the title on the site, e.g. "Web development · Machine learning". */
  focus?: Text;
  duration?: Text;
  place?: Text;
  bullets: Text[];
  /** An extra role at the same place, e.g. an internship. */
  subrole?: { title: Text; dates: string };
  tags: Text[];
  /** CV wording, where it differs from the site. `bullets: []` shows the title line only. */
  cv?: {
    org?: Text;
    role?: Text;
    bullets?: Text[];
  };
};

export const jobs: Job[] = [
  {
    org: { mn: 'Rookie Systems LLC' },
    role: { mn: 'Backend хөгжүүлэгч', en: 'Backend Developer' },
    dates: '2026.06 – 2026.09',
    focus: { mn: 'Вэб хөгжүүлэлт · Машин сургалт', en: 'Web development · Machine learning' },
    duration: { mn: '3 сар', en: '3 months' },
    place: { mn: 'Улаанбаатар', en: 'Ulaanbaatar' },
    bullets: [
      { mn: 'Компанийн үйлчлүүлэгчдэд зориулсан <strong>вэб системийг</strong> хөгжүүлсэн', en: "Developed the company's customer-facing <strong>web system</strong>" },
      { mn: 'Хүнийг царайгаар нь таньж баталгаажуулдаг <strong>eKYC</strong> системд зориулж өгөгдөл цэвэрлэж, бэлтгэсэн', en: 'Cleaned and prepared data for an <strong>eKYC</strong> system that verifies people by their face' },
      { mn: 'Бусад төсөлд зориулж өгөгдөл бэлтгэж, <strong>машин сургалтын загвар</strong> сургасан', en: 'Prepared data and trained <strong>machine-learning models</strong> for other projects' },
    ],
    subrole: { title: { mn: 'AI инженер — дадлага', en: 'AI Engineer — internship' }, dates: '2026.06.01 – 2026.07.01' },
    tags: [
      { mn: 'Backend' }, { mn: 'Fullstack' }, { mn: 'eKYC' },
      { mn: 'Өгөгдөл бэлтгэл', en: 'Data preparation' },
      { mn: 'Machine Learning' },
    ],
    cv: {
      bullets: [
        { mn: 'Үйлчлүүлэгчийн вэб системийн frontend, backend хэсгийг хөгжүүлсэн', en: 'Built front-end and back-end features of the customer-facing web system' },
        { mn: 'Царай таних <strong>eKYC</strong> системийн өгөгдлийг цэвэрлэж, бэлтгэсэн', en: 'Cleaned and prepared data for a face-based <strong>eKYC</strong> verification system' },
        { mn: 'Дотоод төслүүдэд өгөгдөл бэлтгэж, <strong>ML загвар</strong> сургасан', en: 'Prepared datasets and trained <strong>ML models</strong> for internal projects' },
      ],
    },
  },
  {
    org: { mn: 'Хиймэл Оюун Ухааны Улсын Олимпиад', en: 'National AI Olympiad (Mongolia)' },
    role: { mn: 'Зөвлөх багш', en: 'Mentor' },
    dates: '2025',
    bullets: [
      { mn: 'Хиймэл оюун ухааны олимпиадад оролцсон сурагчдад зөвлөх багшаар ажилласан', en: 'Worked as a mentor for students competing in the national AI olympiad' },
    ],
    tags: [{ mn: 'AI' }, { mn: 'Зөвлөх', en: 'Mentoring' }, { mn: 'Сертификат', en: 'Certificate' }],
    cv: { bullets: [] },
  },
];
