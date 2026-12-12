// ─────────────────────────────────────────────────────────────
// CV (хэвлэх нэг хуудас): зөвхөн CV-д хэрэглэгдэх текст, тохиргоо.
// Нэр, утас, имэйл → profile.ts · ажил → experience.ts · төсөл → projects.ts
// боловсрол, шагнал, сертификат → milestones.ts
//
// Засаад `npm run pdf` ажиллуулбал public/cv-mn.pdf, public/cv-en.pdf дахин үүснэ.
// Бүх зүйл нэг A4 хуудсанд багтах ёстой: текстээ товч байлга.
// ─────────────────────────────────────────────────────────────
import type { Text } from './types';

/** Зураг харуулах эсэх. АНУ, Их Британи, Канад руу илгээхдээ false болго (тэнд зураггүй CV хэвийн). */
export const cvShowPhoto = true;

/** Projects.ts-ийн эхний хэдэн төслийг CV-д хэвлэх вэ. */
export const cvProjectCount = 4;

/** Нэрний доорх мэргэжил / the title under the name. */
export const cvHeadline: Text = { mn: 'Backend хөгжүүлэгч · ML инженер', en: 'Backend Developer · ML Engineer' };

/** Товч танилцуулга (2–3 мөр) / short profile. */
export const cvSummary: Text = {
  mn: 'МУИС-ийн Компьютерын ухааны 4-р курсын оюутан. Backend хөгжүүлэлт, машин сургалт чиглэлээр вэб систем, ML загвар хөгжүүлж, production орчинд гаргаж байсан. <strong>Бүтэн цагаар ажиллах боломжтой.</strong>',
  en: 'Final-year Computer Science student at the National University of Mongolia, focused on backend development and machine learning. I build web systems and ML models and ship them to production. <strong>Available for full-time work.</strong>',
};

/**
 * Ур чадвар: текстээр (оноо, шугам биш). ATS систем зураг, шугамыг уншиж чаддаггүй тул текст нь хамгийн найдвартай.
 * Ярилцлага дээр тайлбарлаж чадах зүйлээ л бич.
 */
export const cvSkills: { group: Text; items: string }[] = [
  { group: { mn: 'Програмчлал', en: 'Languages' }, items: 'Python, C/C++, TypeScript, JavaScript, SQL, Java' },
  { group: { mn: 'Backend, веб', en: 'Backend & web' }, items: 'Django/DRF, FastAPI, PostgreSQL, PostGIS, REST, Celery, Next.js, React' },
  { group: { mn: 'ML / AI', en: 'ML / AI' }, items: 'scikit-learn, XGBoost, Random Forest, PyTorch, OpenCV, MediaPipe, Earth Engine' },
  { group: { mn: 'DevOps, хэрэгсэл', en: 'DevOps & tools' }, items: 'Docker, GitHub Actions, Git, Linux, Azure' },
];

/** Хэлний мэдлэг. `level` 0–1: шугамын урт; түвшинг үгээр бас бичнэ. */
export const cvLanguages: { name: Text; note: Text; level: number }[] = [
  { name: { mn: 'Монгол', en: 'Mongolian' }, note: { mn: 'Эх хэл', en: 'Native' }, level: 1 },
  { name: { mn: 'Англи', en: 'English' }, note: { mn: 'Ахисан дунд', en: 'Upper-intermediate' }, level: 0.7 },
];

/** Сонирхол (нэг мөр). Хоосон үлдээвэл хэсэг нь гарахгүй. */
export const cvInterests: Text = { mn: 'Шатар · Сагсан бөмбөг · Ууланд алхах · Ном унших', en: 'Chess · Basketball · Hiking · Reading' };

/** Татаж авах PDF-ийн файлын нэр (хэл бүрээр). */
export const cvFileName = (lang: 'mn' | 'en') => `Tserentogtokh_Batbayar_CV_${lang.toUpperCase()}.pdf`;
