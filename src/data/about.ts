// ─────────────────────────────────────────────────────────────
// Танилцуулга текстүүд: hero-ийн өгүүлбэр, "Миний тухай" хэсэг.
// Intro texts: the hero sentence and the "About" section.
// <span class="muted">…</span> makes text grey, <em>…</em> highlights, <strong>…</strong> is bold.
// ─────────────────────────────────────────────────────────────
import type { Text } from './types';

// ── Portfolio site ──────────────────────────────────────────

/** Том өгүүлбэр, зурагны доор / the big sentence under the portrait. */
export const heroIntro: Text = {
  mn: 'Сайн байна уу, Цэрэнтогтох байна. Backend хөгжүүлэгч болон машин сургалтын инженер чиглэлээр ажиллах сонирхолтой. <span class="muted">— Хамтдаа асуудлаа шийдэцгээе.</span>',
  en: "Hi, I'm Tserentogtokh. I want to work as a backend developer and machine learning engineer. <span class=\"muted\">— Let's solve problems together.</span>",
};

/**
 * Зурагны хажуугийн 4 жижиг шошго / the four labels around the portrait.
 * Order = position: 1 top-left, 2 top-right, 3 bottom-left, 4 bottom-right.
 */
export const heroNotes: { title: Text; tools: string; color: string }[] = [
  { title: { mn: 'Backend', en: 'Backend' }, tools: 'Django · FastAPI · PostgreSQL', color: 'orange' },
  { title: { mn: 'Машин сургалт', en: 'Machine learning' }, tools: 'scikit-learn · XGBoost · Random Forest', color: 'blue' },
  { title: { mn: 'Гүн сургалт', en: 'Deep learning' }, tools: 'PyTorch · CNN · Transformer', color: 'pink' },
  { title: { mn: 'DevOps', en: 'DevOps' }, tools: 'Docker · CI/CD · Azure', color: 'green' },
];

/** "Миний тухай" гарчиг / the About heading. */
export const aboutTitle: Text = {
  mn: 'Backend developer, <em>Machine learning engineer.</em>',
  en: 'Backend developer, <em>machine learning engineer.</em>',
};

/** "Миний тухай" догол мөрүүд / the About paragraphs. */
export const aboutText: { mn: string[]; en: string[] } = {
  mn: [
    'МУИС-ийн <strong>Компьютерын ухааны</strong> 4-р курсын оюутан, 2027 оны хавар төгсөнө. Үзэх ёстой хичээл дууссан тул <strong>бүтэн цагаар ажиллах боломжтой</strong>. 2026 оны зун Rookie Systems компанид 3 сарын хугацаанд дадлага хийхдээ тус компанийн үйлчлүүлэгчидтэйгээ харилцдаг вэб системийг хөгжүүлж, хүнийг царайгаар нь таньж баталгаажуулдаг (eKYC) системийн өгөгдлийг бэлтгэж ажилласан.',
    'Мэргэжлийн чиглэлээр хамгийн их сонирхдог зүйл маань <strong>машин сургалт</strong> болон алгоритмын бодлого. Мэдэхгүй зүйлсээ судлаж ойлгох, хэцүү асуудлыг шийдвэрлэх дуртай. Томоохон төслүүд дээр ажиллан шинэ багтай болж хамтдаа өсөн дэвжих хүсэлтэй байна.',
  ],
  en: [
    "I'm a fourth-year <strong>Computer Science</strong> student at the National University of Mongolia, graduating in spring 2027. Only my thesis is left, so I'm <strong>available for full-time work</strong>. In summer 2026 I did a three-month internship at Rookie Systems, where I developed the web system the company uses to work with its customers and prepared data for a face-verification (eKYC) system.",
    "Professionally, what interests me most is <strong>machine learning</strong> and algorithmic problem solving. I like digging into things I don't know yet and solving hard problems. I want to work on large projects and grow together with a new team.",
  ],
};

// ── CV page ─────────────────────────────────────────────────

export const cvTitle: Text = { mn: 'Backend хөгжүүлэгч · Машин сургалт', en: 'Backend Developer · Machine Learning' };

export const cvLead: Text = {
  mn: '<strong>Rookie Systems</strong>-д backend, fullstack болон машин сургалтын чиглэлээр ажиллаж байсан, МУИС-ийн Компьютерын ухааны 4-р түвшний оюутан. Machine learning, web development, computer vision-ий бодит төслүүд хэрэгжүүлж байсан.',
  en: 'Final-year Computer Science student at NUM who has worked on backend, full-stack and machine-learning projects at <strong>Rookie Systems</strong>. I have delivered real projects in machine learning, web development and computer vision.',
};

export const cvAbout: { mn: string[]; en: string[] } = {
  mn: [
    'Би <strong>компьютерын ухааны</strong> чиглэлээр суралцаж буй, <strong>бүтэн цагаар ажиллах боломжтой</strong> 4-р түвшний оюутан. Ирэх хавар төгсөх бөгөөд бакалаврын судалгааны ажлаас өөр хичээлгүй. Rookie Systems-д backend хөгжүүлэгчээр ажиллаж, веб систем, eKYC өгөгдөл, машин сургалтын загвар дээр ажилласан.',
    'Мэргэжлийн хүрээнд <strong>машин сургалт</strong>, алгоритмын бодлого бодох сонирхолтой; шинэ зүйл сурах, асуудал шийдвэрлэх дуртай. Багаар ажиллах чадвартай, харилцааны соёлтой. Бодит төслүүд дээр ажиллаж илүү их зүйл суралцах, найрсаг хамт олонтой болж, хамтдаа өсөн дэвжих хүсэл эрмэлзэлтэй.',
  ],
  en: [
    "I'm a final-year <strong>Computer Science</strong> student, <strong>available for full-time work</strong>. I graduate next spring and only my bachelor's thesis remains. At Rookie Systems I worked as a backend developer on a customer-facing web system, eKYC data and machine-learning models.",
    "I'm most interested in <strong>machine learning</strong> and algorithmic problem solving, and I enjoy learning new things and solving hard problems. I work well in a team and communicate clearly. I want to keep growing on real products alongside a friendly, experienced team.",
  ],
};
