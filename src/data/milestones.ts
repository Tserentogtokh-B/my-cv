// ─────────────────────────────────────────────────────────────
// Шагнал, тэтгэлэг, боловсрол, сертификат. Сайт болон CV хоёуланд гарна.
// Awards, education and certificates, shared by the site and the CV.
// ─────────────────────────────────────────────────────────────
import type { Text } from './types';

const scholarship: Text = { mn: 'Тэтгэлэг', en: 'Scholarship' };

/** Newest first. `scholarship: true` gives the green dot. */
export const awards: { date: Text; title: Text; badge: Text; scholarship?: boolean }[] = [
  { date: { mn: '2026' }, title: { mn: 'Ortoo CTF' }, badge: { mn: 'CTF' } },
  { date: { mn: '2026' }, title: { mn: 'Open Parliament Hackathon' }, badge: { mn: 'Hackathon' } },
  { date: { mn: '2026' }, title: { mn: 'Голомт банкны тэтгэлэг', en: 'Golomt Bank Scholarship' }, badge: scholarship, scholarship: true },
  { date: { mn: '2025 намар', en: 'Fall 2025' }, title: { mn: 'Teso Group тэтгэлэг', en: 'Teso Group Scholarship' }, badge: scholarship, scholarship: true },
  { date: { mn: '2024 намар', en: 'Fall 2024' }, title: { mn: 'MCS Group тэтгэлэг', en: 'MCS Group Scholarship' }, badge: scholarship, scholarship: true },
];

export const education = {
  school: { mn: 'Монгол Улсын Их Сургууль (МУИС)', en: 'National University of Mongolia (NUM)' } as Text,
  program: { mn: 'Компьютерын ухаан, бакалавр · Мэдээлэл, компьютерын ухааны тэнхим', en: "Bachelor's in Computer Science · Dept. of Information and Computer Sciences" } as Text,
  /** Short degree name and years for the CV. */
  degree: { mn: 'Компьютерын ухааны бакалавр', en: 'B.Sc. in Computer Science' } as Text,
  years: { mn: '2023 – 2027', en: '2023 – 2027' } as Text,
  gpa: 'GPA 3.6 / 4.0',
  /** Small labels; `ok` makes it green. */
  pills: [
    { text: { mn: '2023 – 2027 (хавар)', en: '2023 – spring 2027' } },
    { text: { mn: '4-р түвшин', en: '4th year' } },
    { text: { mn: 'GPA 3.6 / 4.0' }, ok: true },
  ] as { text: Text; ok?: boolean }[],
  note: { mn: 'Зөвхөн <b>бакалаврын судалгааны ажил</b> үлдсэн.', en: "Only the <b>bachelor's thesis</b> remains." } as Text,
};

/** `inProgress: true` adds "In progress" under the date. `onCv: false` keeps it off the CV. */
export const certificates: { title: Text; issuer: Text; date: string; inProgress?: boolean; onCv?: boolean }[] = [
  { title: { mn: 'Grow with Google — AI Engineer' }, issuer: { mn: 'Teach For Mongolia' }, date: '2026.11 –', inProgress: true },
  { title: { mn: 'Billion Trees' }, issuer: { mn: 'Сертификат', en: 'Certificate' }, date: '2026.10.18' },
  { title: { mn: 'Хиймэл Оюун Ухааны Улсын Олимпиад', en: 'National AI Olympiad' }, issuer: { mn: 'Зөвлөх багшийн сертификат', en: 'Mentor certificate' }, date: '2025', onCv: false },
];
