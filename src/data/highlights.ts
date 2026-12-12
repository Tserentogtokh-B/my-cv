// ─────────────────────────────────────────────────────────────
// Тоо баримт (hero-ийн доорх 4 тоо) ба "Сүүлийн үед" гүйдэг мөр.
// The four numbers under the hero, and the scrolling "Recently" ticker.
// ─────────────────────────────────────────────────────────────
import type { Text } from './types';

export type Fact = {
  /** The number. On the site it counts up from 0. */
  value: string;
  /** Digits after the dot, for the count-up (3.6 → 1). */
  decimals?: number;
  /** Small text after the number, e.g. "/4.0" or "сар". */
  suffix?: Text;
  label: Text;
};

/** Сайтын hero / the site hero. */
export const siteFacts: Fact[] = [
  { value: '3.6', decimals: 1, suffix: { mn: '/4.0' }, label: { mn: 'Голч дүн (GPA), МУИС', en: 'GPA at the National University of Mongolia' } },
  { value: '3', label: { mn: 'Авсан тэтгэлэг — Голомт банк, Teso, MCS', en: 'Scholarships — Golomt Bank, Teso, MCS' } },
  { value: '6', label: { mn: 'Хийсэн төсөл — вэб, AI, тоглоом', en: 'Projects — web, AI and games' } },
  { value: '3', suffix: { mn: 'сар', en: 'mo' }, label: { mn: 'Rookie Systems компанид ажилласан', en: 'Worked at Rookie Systems' } },
];

/** CV хуудас / the CV page. */
export const cvFacts: Fact[] = [
  { value: '3', suffix: { mn: 'сар', en: 'mo' }, label: { mn: 'Rookie Systems-д backend / ML', en: 'Backend & ML at Rookie Systems' } },
  { value: '3.6', suffix: { mn: '/4.0' }, label: { mn: 'Голч дүн (GPA), МУИС', en: 'GPA at NUM' } },
  { value: '3', label: { mn: 'Тэтгэлэг — Голомт банк, Teso, MCS', en: 'Scholarships — Golomt Bank, Teso, MCS' } },
  { value: '6', label: { mn: 'AI, ML, computer vision төсөл', en: 'AI, ML & computer vision projects' } },
];

/** Гүйдэг мөр / the ticker. `title` is bold, `note` is grey. */
export const ticker: { title: Text; note: Text }[] = [
  { title: { mn: 'Rookie Systems' }, note: { mn: 'Backend · ML · 2026', en: 'Backend · ML · 2026' } },
  { title: { mn: 'Open Parliament Hackathon' }, note: { mn: '2026' } },
  { title: { mn: 'Ortoo CTF' }, note: { mn: '2026' } },
  { title: { mn: 'Голомт банкны тэтгэлэг', en: 'Golomt Bank Scholarship' }, note: { mn: '2026' } },
  { title: { mn: 'Хиймэл Оюун Ухааны Олимпиад', en: 'National AI Olympiad' }, note: { mn: 'Зөвлөх багш · 2025', en: 'Mentor · 2025' } },
  { title: { mn: 'Grow with Google — AI Engineer' }, note: { mn: 'Суралцаж байна', en: 'In progress' } },
  { title: { mn: 'Teso Group тэтгэлэг', en: 'Teso Group Scholarship' }, note: { mn: '2025' } },
  { title: { mn: 'MCS Group тэтгэлэг', en: 'MCS Group Scholarship' }, note: { mn: '2024' } },
];
