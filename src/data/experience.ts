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
  /** Two letters for the CV logo square. */
  logo?: string;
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
  cv?: {
    /** Show as one compact line on the CV instead of a full card. */
    compact?: boolean;
    org?: Text;
    role?: Text;
    focus?: Text;
    bullets?: Text[];
  };
};

export const jobs: Job[] = [
  {
    org: { mn: 'Rookie Systems LLC' },
    logo: 'RS',
    role: { mn: 'Backend хөгжүүлэгч', en: 'Backend Developer' },
    dates: '2026.06 – 2026.09',
    focus: { mn: 'Вэб хөгжүүлэлт · Машин сургалт', en: 'Web development · Machine learning' },
    duration: { mn: '3 сар', en: '3 months' },
    place: { mn: 'Улаанбаатар', en: 'Ulaanbaatar' },
    bullets: [
      { mn: 'Компанийн харилцагчдын ашигладаг <strong>вэб системийн</strong> нүүр болон ар талыг хөгжүүлсэн', en: "Built features on both the front and back end of the company's customer <strong>web system</strong>" },
      { mn: 'Хүнийг онлайнаар таньж баталгаажуулдаг <strong>eKYC</strong> системд зориулж өгөгдөл цэвэрлэж, бэлтгэсэн', en: "Cleaned and prepared data for an <strong>eKYC</strong> system that verifies people's identity online" },
      { mn: 'Бусад төсөлд зориулж өгөгдөл бэлтгэж, <strong>машин сургалтын загвар</strong> сургасан', en: 'Prepared data and trained <strong>machine-learning models</strong> for other projects' },
      { mn: '<strong>3 хүнтэй багийг</strong> ахалсан', en: 'Led a <strong>team of three</strong>' },
    ],
    subrole: { title: { mn: 'AI инженер — дадлага', en: 'AI Engineer — internship' }, dates: '2026.06.01 – 2026.07.01' },
    tags: [
      { mn: 'Backend' }, { mn: 'Fullstack' }, { mn: 'eKYC' },
      { mn: 'Өгөгдөл бэлтгэл', en: 'Data preparation' },
      { mn: 'Machine Learning' },
      { mn: 'Багийн удирдлага', en: 'Team lead' },
    ],
    cv: {
      focus: { mn: 'Fullstack хөгжүүлэлт · Машин сургалтын инженерчлэл', en: 'Full-stack development · Machine-learning engineering' },
      bullets: [
        { mn: 'Байгууллагын хэрэглэгчидтэй харилцах <strong>веб систем</strong> дээр fullstack хөгжүүлэгчийн үүрэг гүйцэтгэсэн', en: "Worked as a full-stack developer on the company's customer-facing <strong>web system</strong>" },
        { mn: '<strong>eKYC</strong> (цахимаар таньж баталгаажуулах) систем дээр өгөгдөл бэлтгэх, цэвэрлэх ажил хийсэн', en: 'Prepared and cleaned data for an <strong>eKYC</strong> identity-verification system' },
        { mn: 'Бусад төсөлд өгөгдөл бэлтгэж, <strong>машин сургалтын загвар</strong> сургасан', en: 'Built datasets and trained <strong>machine-learning models</strong> for other projects' },
        { mn: '<strong>3 хүнтэй баг</strong> удирдсан', en: 'Led a <strong>team of 3</strong>' },
      ],
    },
  },
  {
    org: { mn: 'Хиймэл Оюун Ухааны Улсын Олимпиад', en: 'National AI Olympiad (Mongolia)' },
    role: { mn: 'Зөвлөх багш', en: 'Mentor' },
    dates: '2025',
    bullets: [
      { mn: 'Хиймэл оюун ухааны олимпиадад оролцсон сурагчдад зөвлөх багшаар тусалсан', en: 'Mentored school students competing in the national AI olympiad' },
    ],
    tags: [{ mn: 'AI' }, { mn: 'Зөвлөх', en: 'Mentoring' }, { mn: 'Сертификат', en: 'Certificate' }],
    cv: {
      compact: true,
      org: { mn: 'Хиймэл Оюун Ухааны Улсын Олимпиад', en: 'National Artificial Intelligence Olympiad (Mongolia)' },
      role: { mn: 'Зөвлөх багш', en: 'Mentor — advised competing students' },
    },
  },
];
