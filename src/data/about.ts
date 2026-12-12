// ─────────────────────────────────────────────────────────────
// Танилцуулга текстүүд: hero-ийн өгүүлбэр, "Миний тухай" хэсэг.
// Intro texts: the hero sentence and the "About" section.
// <span class="muted">…</span> makes text grey, <em>…</em> highlights, <strong>…</strong> is bold.
// ─────────────────────────────────────────────────────────────
import type { Text } from './types';

// ── Portfolio site ──────────────────────────────────────────

/** Том өгүүлбэр, зурагны доор / the big sentence under the portrait. */
export const heroIntro: Text = {
  mn: 'Сайн байна уу, Цэрэнтогтох байна. Вэб системийн backend хөгжүүлэгч болон машин сургалтын инженер чиглэлээр ажиллах сонирхолтой. <span class="muted">—Хамтдаа асуудлаа шийдэцгээе.</span>',
  en: "Hi, I'm Tserentogtokh. I build web apps that solve everyday problems <span class=\"muted\">— from a map that tracks forest fire risk to a site for ordering desserts.</span>",
};

/** Зурагны хажуугийн 4 жижиг шошго / the four labels around the portrait. */
export const heroNotes: { title: Text; tools: string; color: string }[] = [
  { title: { mn: 'Backend', en: 'Backend' }, tools: 'Django · FastAPI · PostgreSQL', color: 'orange' },
  { title: { mn: 'Машин сургалт', en: 'Machine learning' }, tools: 'XGBoost · Random Forest', color: 'blue' },
  { title: { mn: 'Зураг, видео таних', en: 'Computer vision' }, tools: 'OpenCV · MediaPipe', color: 'pink' },
  { title: { mn: 'Газрын зураг, ГМС', en: 'Maps & GIS' }, tools: 'PostGIS · Earth Engine', color: 'green' },
];

/** "Миний тухай" гарчиг / the About heading. */
export const aboutTitle: Text = {
  mn: 'Backend developer, <em>Machine learning engineer.</em>',
  en: "I write the parts of websites you don't see, <em>and train AI models that learn from data.</em>",
};

/** "Миний тухай" догол мөрүүд / the About paragraphs. */
export const aboutText: { mn: string[]; en: string[] } = {
  mn: [
    'МУИС-ийн <strong>Компьютерын ухааны</strong> 4-р курсын оюутан, 2027 оны хавар төгсөнө. Үзэх ёстой хичээл дууссан тул <strong>бүтэн цагаар ажиллах боломжтой</strong>. 2026 оны зун Rookie Systems компанид 3 сар ажиллахдаа харилцагчийн вэб систем хөгжүүлж, хүнийг онлайнаар таньж баталгаажуулдаг (eKYC) системийн өгөгдөл бэлтгэж, 3 хүнтэй багийг удирдан ажилласан.',
    'Хамгийн их сонирхдог зүйл маань <strong>машин сургалт</strong> болон алгоритмын бодлого. Мэдэхгүй судлаж ойлгох, хэцүү асуудлыг шийдвэрлэх дуртай. Одоо бодит төсөл дээр ажиллан шинэ багтай болж хамтдаа өсөн дэвжих хүсэлтэй байна.',
  ],
  en: [
    "I'm a fourth-year <strong>Computer Science</strong> student at the National University of Mongolia, graduating in spring 2027. Only my thesis is left, so I'm <strong>available for full-time work</strong>. In summer 2026 I spent three months at Rookie Systems, where I worked on a customer-facing web system, prepared data for an online identity-check (eKYC) system, and led a team of three.",
    "What I enjoy most is <strong>machine learning</strong> and algorithm puzzles. I like learning things I don't know yet and sticking with hard problems. Next, I want to work on a real product with real users, alongside a team I can learn from.",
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
    'Би <strong>компьютерын ухааны</strong> чиглэлээр суралцаж буй, <strong>бүтэн цагаар ажиллах боломжтой</strong> 4-р түвшний оюутан. Ирэх хавар төгсөх бөгөөд бакалаврын судалгааны ажлаас өөр хичээлгүй. Rookie Systems-д backend хөгжүүлэгчээр ажиллаж, веб систем, eKYC өгөгдөл, машин сургалтын загвар дээр ажилласан бөгөөд 3 хүнтэй баг удирдсан.',
    'Мэргэжлийн хүрээнд <strong>машин сургалт</strong>, алгоритмын бодлого бодох сонирхолтой; шинэ зүйл сурах, асуудал шийдвэрлэх дуртай. Багаар ажиллах чадвартай, харилцааны соёлтой. Бодит төслүүд дээр ажиллаж илүү их зүйл суралцах, найрсаг хамт олонтой болж, хамтдаа өсөн дэвжих хүсэл эрмэлзэлтэй.',
  ],
  en: [
    "I'm a final-year <strong>Computer Science</strong> student, <strong>available for full-time work</strong>. I graduate next spring and only my bachelor's thesis remains. At Rookie Systems I worked as a backend developer on a customer-facing web system, eKYC data and machine-learning models, and led a team of three.",
    "I'm most interested in <strong>machine learning</strong> and algorithmic problem solving, and I enjoy learning new things and solving hard problems. I work well in a team and communicate clearly. I want to keep growing on real products alongside a friendly, experienced team.",
  ],
};
