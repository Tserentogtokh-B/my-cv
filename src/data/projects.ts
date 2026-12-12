// ─────────────────────────────────────────────────────────────
// Төслүүд. Энд нэмсэн төсөл сайт болон CV хоёуланд гарна.
// Projects. Each one appears on both the site and the CV, in this order.
//
// Шинэ төсөл нэмэх: доорх блокуудын нэгийг хуулаад агуулгыг нь соль.
// Зургаа public/assets/projects/ руу .webp хэлбэрээр (1200–1440px өргөн) хийнэ.
//
// featured: true  → сайт дээр том карт
// featured: false → сайт дээр жижиг карт
// `cv` → CV дээрх товч 2 мөр. CV эхний 4 төслийг хэвлэнэ (src/data/cv.ts).
// ─────────────────────────────────────────────────────────────
import type { Text } from './types';

export type Project = {
  title: Text;
  featured: boolean;
  /** Shown on big cards only. */
  year?: string;
  /** Short technical label, e.g. "Full-stack · Payments". */
  kind: string;
  /** Extra grey note on big cards, e.g. "Course project". */
  note?: Text;
  /** Link to the running site, if there is one. */
  live?: string;
  liveLabel?: Text;
  /** GitHub link. Leave out for a private repo: the card then says "Private repo". */
  source?: string;
  /** Screenshot, or `drawing` for a hand-drawn SVG instead (see components/drawings). */
  image?: { src: string; width: number; height: number };
  drawing?: 'boards';
  /** Background tint of big cards: 'forest' | 'dessert'. */
  tint?: string;
  desc: Text;
  /** Shown on big cards and on the CV. */
  bullets?: Text[];
  tags: string[];
  /**
   * CV: the first projects in this list are printed (how many: src/data/cv.ts → cvProjectCount).
   * Each shows its title, a tech line (`stack`, or `tags` when left out) and these short bullets.
   */
  cv?: {
    bullets: Text[];
    stack?: string[];
  };
};

export const projects: Project[] = [
  {
    title: { mn: 'MFIS — Монголын ойн мэдээллийн систем', en: 'MFIS — Mongolian Forest Intelligence System' },
    featured: false,
    year: '2026',
    kind: 'Full-stack · Geospatial ML',
    note: { mn: 'FOREST200 хичээлийн төсөл', en: 'FOREST200 course project' },
    live: 'https://4-194-28-157.sslip.io/mn',
    liveLabel: { mn: 'Шууд үзэх', en: 'Live demo' },
    image: { src: 'assets/projects/mfis.webp', width: 1200, height: 717 },
    tint: 'forest',
    desc: {
      mn: 'Монголын ой хаана байгаа, хэрхэн өөрчлөгдөж байгаа, хаана түймэр гарах эрсдэл өндөр байгааг хиймэл дагуулын зургаас харуулдаг онлайн газрын зураг.',
      en: "An online map that uses satellite images to show where Mongolia's forests are, how they're changing, and where fires are most likely to start.",
    },
    bullets: [
      { mn: 'Хиймэл дагуулын зургаас ой, ой бус газрыг ялгадаг загвар сургасан — шалгалтын 659 цэгийн <strong>92.1%</strong>-ийг зөв таньсан (Random Forest)', en: 'Trained a model that tells forest from non-forest in satellite images — it got <strong>92.1%</strong> of 659 test points right (Random Forest)' },
      { mn: 'Түймрийн эрсдэл (XGBoost), ойн биомасс, өөрчлөлтийг тооцдог; NASA-гийн галын мэдээг 15 минут тутам шинэчилнэ', en: "Estimates fire risk (XGBoost), forest biomass and change; pulls NASA's live fire alerts every 15 minutes" },
      { mn: 'Backend нь Django + PostGIS, газрын зураг нь Next.js + MapLibre; Docker, CI', en: 'Django + PostGIS on the backend, Next.js + MapLibre for the map; Docker, CI' },
    ],
    tags: ['Python', 'Django', 'PostGIS', 'Next.js', 'Earth Engine', 'XGBoost', 'Docker'],
    cv: {
      stack: ['Django', 'PostGIS', 'Next.js', 'XGBoost', 'Earth Engine', 'Docker'],
      bullets: [
        { mn: 'Random Forest ойн зураглал: 659 лавлах цэгт <strong>92.1%</strong> нарийвчлал', en: 'Random Forest forest map: <strong>92.1%</strong> accuracy on 659 reference points' },
        { mn: 'XGBoost түймрийн эрсдэлийн загвар; NASA FIRMS мэдээ 15 мин тутам', en: 'XGBoost fire-risk model; live NASA FIRMS fire data every 15 min' },
      ],
    },
  },
  {
    title: { mn: 'Belchika Dessert Station' },
    featured: false,
    year: '2026',
    kind: 'Full-stack · Payments',
    note: { mn: 'Azure VM дээр ажиллаж байна', en: 'Running on an Azure VM' },
    live: 'https://belchika.4-194-28-157.sslip.io/mn',
    liveLabel: { mn: 'Шууд үзэх', en: 'Live site' },
    image: { src: 'assets/projects/belchika.webp', width: 1440, height: 900 },
    tint: 'dessert',
    desc: {
      mn: 'Belchika Dessert Station амттаны газарт зориулсан сайт. Хэрэглэгч цэсээ үзээд урьдчилан захиалж, QPay-ээр төлөөд, захиалга нь хэзээ бэлэн болохыг шууд хардаг. Ажилчид бүх захиалгаа тусдаа самбараас хянана.',
      en: 'A website for Belchika Dessert Station, a dessert shop in Ulaanbaatar. Customers browse the menu, order ahead, pay with QPay and see when their order is ready; staff track every order from their own dashboard.',
    },
    bullets: [
      { mn: 'Авах цаг нь сагсанд юу байгаагаас хамаарна: хайлдаг амттанд <strong>15 минутын</strong> нарийн цаг, бусдад 30 минутын завсар, бялууг хэд хоногийн өмнө захиална', en: "Pickup times adapt to what's in the cart: exact <strong>15-minute</strong> slots for anything that melts, 30-minute windows for the rest, and cakes ordered days ahead" },
      { mn: 'Олон хүн нэг зэрэг захиалсан ч нэг цагт салбарын даах хэмжээнээс илүү захиалга орохгүй (Postgres advisory lock)', en: 'Even when many people check out at once, a time slot never gets more orders than the shop can handle (Postgres advisory lock)' },
      { mn: 'QPay, И-баримт, SMS-ээр нэвтрэх, ажилтны эрхийн түвшин; автомат тест (Vitest, Playwright); Docker + Caddy дээр HTTPS-тэй ажилладаг', en: 'QPay, e-barimt receipts, SMS sign-in and staff roles; automated tests (Vitest, Playwright); runs in Docker behind Caddy with HTTPS' },
    ],
    tags: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Tailwind v4', 'QPay', 'Playwright', 'Docker'],
    cv: {
      stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'QPay', 'Docker', 'Azure'],
      bullets: [
        { mn: 'QPay төлбөр, И-баримт, ажилтны самбартай онлайн захиалга', en: 'Online pre-orders with QPay, e-barimt receipts and a role-based staff panel' },
        { mn: '<strong>Postgres advisory lock</strong> 15 минутын авах цагийг хэтрэхээс сэргийлнэ', en: '<strong>Postgres advisory locks</strong> prevent overbooking of 15-minute pickup slots' },
      ],
    },
  },
  {
    title: { mn: 'Хонио хашцгаая', en: 'Herd the Sheep' },
    featured: false,
    kind: 'Computer Vision · Game AI',
    source: 'https://github.com/Tserentogtokh-B/hand_gesture_game',
    image: { src: 'assets/projects/hand.webp', width: 960, height: 524 },
    desc: {
      mn: 'Гарын хөдөлгөөнөөр тоглогчоо удирдаж, хонио барьж аваад хашаандаа хүргэдэг тоглоом. Та тоглогчоо өөрийн гараар удирдах бол нөгөө талд AI өрсөлдөгч өөрт хамгийн ойр байгаа хонийг богино замын алгоритм ашиглан барина.',
      en: 'A game where you steer your shepherd with hand movements, catch sheep and carry them back to your pen. On the other side, an AI rival uses a shortest-path algorithm to catch whichever sheep is closest to it.',
    },
    tags: ['Python', 'Pygame', 'OpenCV', 'MediaPipe'],
    cv: {
      bullets: [
        { mn: 'MediaPipe хурууг бодит хугацаанд мөрдөж, тоглогчийг удирдана', en: "MediaPipe tracks the player's finger in real time to steer the shepherd" },
        { mn: 'AI өрсөлдөгч хамгийн ойр хонийг богино замын хайлтаар хөөнө', en: 'An AI rival chases the nearest sheep using shortest-path search' },
      ],
    },
  },
  {
    title: { mn: 'Агуулахын автомат робот', en: 'Autonomous Warehouse Robots' },
    featured: false,
    kind: 'Multi-agent systems',
    source: 'https://github.com/Tserentogtokh-B/warehouse_robots-',
    image: { src: 'assets/projects/warehouse.webp', width: 960, height: 597 },
    desc: {
      mn: 'Агуулахад олон робот зэрэг ажиллаж захиалга цуглуулдаг симуляц. Роботууд бие биетэйгээ мөргөлдөхгүй, зам хаахгүйгээр замаа төлөвлөж, цэнэг нь дуусахаар цэнэглэгч рүүгээ буцна.',
      en: "A simulated warehouse where many robots pick orders at once. They plan routes that don't crash into or block each other, and head back to charge when their battery runs low.",
    },
    tags: ['Python', 'Pygame', 'MAPF', 'FSM'],
    cv: {
      bullets: [
        { mn: 'MAPF зам төлөвлөлт: роботууд мөргөлдөөн, түгжрэлээс зайлсхийнэ', en: 'MAPF path planning re-routes robots around collisions and deadlocks' },
        { mn: 'Сул роботод даалгавар хуваарилна; робот бүр FSM-ээр ажиллана', en: 'Idle robots get tasks; each runs a state machine and returns to charge' },
      ],
    },
  },
  {
    title: { mn: 'Digger — ухаалаг мангастай тоглоом', en: 'Digger with pathfinding enemies' },
    featured: false,
    kind: 'Game AI · Graphs',
    source: 'https://github.com/Tserentogtokh-B/digger_game',
    image: { src: 'assets/projects/digger.webp', width: 960, height: 632 },
    desc: {
      mn: 'Хуучны аркад маягийн ухах тоглоом, эхнээс нь бичсэн. Газар ухаж алт цуглуулна. Мангасууд хамгийн богино замаар (Dijkstra) тоглогчийг хөөнө, харин дээрээс нь алт унагаж дарж болно.',
      en: 'An arcade-style digging game written from scratch. Dig for gold while monsters chase you along the shortest path (Dijkstra), or drop gold on their heads.',
    },
    tags: ['Python', 'Pygame', 'Dijkstra'],
    cv: {
      bullets: [
        { mn: 'Мангасууд кадр бүрт Dijkstra-аар тоглогч хүртэлх хамгийн богино замыг олно', en: 'Monsters re-run Dijkstra every frame to find the shortest path to the player' },
        { mn: 'Сүлжээн дээрх таталцал, мөргөлдөөн, дахин төрөх хугацааг эхнээс нь бичсэн', en: 'Grid physics written from scratch: gravity, crush collisions and respawn timers' },
      ],
    },
  },
];

/** "Бусад төслүүд" холбоос / the "more on GitHub" link. */
export const moreProjectsUrl = 'https://github.com/Tserentogtokh-B?tab=repositories';
