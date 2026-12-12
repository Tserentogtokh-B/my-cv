// ─────────────────────────────────────────────────────────────
// Төслүүд. Энд нэмсэн төсөл сайт болон CV хоёуланд гарна.
// Projects. Each one appears on both the site and the CV, in this order.
//
// Шинэ төсөл нэмэх: доорх блокуудын нэгийг хуулаад агуулгыг нь соль.
// Зургаа public/assets/projects/ руу .webp хэлбэрээр (1200–1440px өргөн) хийнэ.
//
// featured: true  → сайт дээр том карт (MFIS, Belchika шиг)
// featured: false → сайт дээр жижиг карт
// `cv` holds the wording used on the printable CV, where it differs from the site.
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
  cv?: {
    title?: Text;
    desc?: Text;
    bullets?: Text[];
    tags?: string[];
    /** Address printed on the PDF. Defaults to the live or GitHub link. */
    url?: string;
  };
};

export const projects: Project[] = [
  {
    title: { mn: 'MFIS — Монголын ойн мэдээллийн систем', en: 'MFIS — Mongolian Forest Intelligence System' },
    featured: true,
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
      { mn: 'Ар тал нь Django + PostGIS, газрын зураг нь Next.js + MapLibre; Docker, CI', en: 'Django + PostGIS behind the scenes, Next.js + MapLibre for the map; Docker, CI' },
    ],
    tags: ['Python', 'Django', 'PostGIS', 'Next.js', 'Earth Engine', 'XGBoost', 'Docker'],
    cv: {
      desc: {
        mn: 'Хиймэл дагуулын зураг, ГМС, машин сургалтаар ойн нөөц, өөрчлөлт, түймрийн эрсдлийг шинжлэх геоорон зайн самбар (FOREST200 хичээлийн төсөл).',
        en: 'A geospatial dashboard that tracks forest cover, change and fire risk from satellite imagery, GIS and machine learning (FOREST200 course project).',
      },
      bullets: [
        { mn: 'Ой/ой бус зураглал — Random Forest, 10 км блок CV; 659 лавлах цэгээр шалгасан нарийвчлал <strong>92.1%</strong>', en: 'Forest/non-forest map — Random Forest with 10 km spatial block CV; <strong>92.1%</strong> accuracy on 659 reference points' },
        { mn: 'Түймрийн эрсдэл (XGBoost), биомасс, өөрчлөлт илрүүлэлт; NASA FIRMS-ийн галын мэдээ 15 мин тутам', en: 'Fire risk (XGBoost), biomass and change detection; live NASA FIRMS fire data every 15 min' },
        { mn: 'Django REST + PostGIS API, Next.js + MapLibre самбар, Docker, CI', en: 'Django REST + PostGIS API, Next.js + MapLibre front end, Docker, CI' },
      ],
    },
  },
  {
    title: { mn: 'Belchika Dessert Station' },
    featured: true,
    year: '2026',
    kind: 'Full-stack · Payments',
    note: { mn: 'Azure VM дээр ажиллаж байна', en: 'Running on an Azure VM' },
    live: 'https://belchika.4-194-28-157.sslip.io/mn',
    liveLabel: { mn: 'Шууд үзэх', en: 'Live site' },
    image: { src: 'assets/projects/belchika.webp', width: 1440, height: 900 },
    tint: 'dessert',
    desc: {
      mn: 'Улаанбаатарын амттаны газарт зориулсан сайт. Хэрэглэгч цэсээ үзээд урьдчилан захиалж, QPay-ээр төлөөд, захиалга нь хэзээ бэлэн болохыг шууд хардаг. Ажилчид бүх захиалгаа тусдаа самбараас хянана.',
      en: 'A website for an Ulaanbaatar dessert shop. Customers browse the menu, order ahead, pay with QPay and see when their order is ready; staff track every order from their own dashboard.',
    },
    bullets: [
      { mn: 'Авах цаг нь сагсанд юу байгаагаас хамаарна: хайлдаг амттанд <strong>15 минутын</strong> нарийн цаг, бусдад 30 минутын завсар, бялууг хэд хоногийн өмнө захиална', en: "Pickup times adapt to what's in the cart: exact <strong>15-minute</strong> slots for anything that melts, 30-minute windows for the rest, and cakes ordered days ahead" },
      { mn: 'Олон хүн нэг зэрэг захиалсан ч нэг цагт салбарын даах хэмжээнээс илүү захиалга орохгүй (Postgres advisory lock)', en: 'Even when many people check out at once, a time slot never gets more orders than the shop can handle (Postgres advisory lock)' },
      { mn: 'QPay, И-баримт, SMS-ээр нэвтрэх, ажилтны эрхийн түвшин; автомат тест (Vitest, Playwright); Docker + Caddy дээр HTTPS-тэй ажилладаг', en: 'QPay, e-barimt receipts, SMS sign-in and staff roles; automated tests (Vitest, Playwright); runs in Docker behind Caddy with HTTPS' },
    ],
    tags: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Tailwind v4', 'QPay', 'Playwright', 'Docker'],
    cv: {
      desc: {
        mn: 'Улаанбаатарын амттаны газрын хоёр хэлтэй сайт: меню, онлайн урьдчилсан захиалга, QPay төлбөр, ажилтны самбар. Azure VM дээр ажиллаж байна.',
        en: 'A bilingual site for an Ulaanbaatar dessert shop: menu, online pre-orders with QPay payment and a staff dashboard. Running on an Azure VM.',
      },
      bullets: [
        { mn: 'Авах цаг сагснаас хамаарна: хайлдаг амттанд яг 15 минутын цаг, бусдад 30 минутын цонх', en: 'Pickup times depend on the cart: exact 15-minute slots for anything that melts, 30-minute windows for the rest' },
        { mn: 'Салбарын багтаамжийг <strong>Postgres advisory lock</strong>-оор хянана — зэрэг захиалга хэтрэхгүй', en: "Branch capacity enforced with a <strong>Postgres advisory lock</strong>, so concurrent checkouts can't overbook" },
      ],
      tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'QPay', 'Docker'],
      url: 'belchika.4-194-28-157.sslip.io',
    },
  },
  {
    title: { mn: 'Хонио хашцгаая', en: 'Herd the Sheep' },
    featured: false,
    kind: 'Computer Vision · Game AI',
    source: 'https://github.com/Tserentogtokh-B/hand_gesture_game',
    image: { src: 'assets/projects/hand.webp', width: 960, height: 524 },
    desc: {
      mn: 'Камерын өмнө долоовор хуруугаа хөдөлгөөд хонио хашаа руу хөөдөг тоглоом. Компьютер таны хурууг шууд дагаж, нөгөө талд AI өрсөлдөгч хамгийн ойрын хонийг сонгон хөөж уралдана.',
      en: 'Herd sheep by moving your finger in front of a webcam. The computer follows your finger in real time while an AI rival races you, always going for the nearest sheep.',
    },
    tags: ['Python', 'Pygame', 'OpenCV', 'MediaPipe'],
    cv: {
      title: { mn: 'Хонио хашцгаая', en: 'Herd the Sheep <span class="alt">· Хонио хашцгаая</span>' },
      desc: {
        mn: 'Камерын өмнө долоовор хуруугаа хөдөлгөж тоглодог хонь хашаалах тоглоом. Тоглогч AI агенттай уралдаж, хониндоо хашаандаа түрүүлж оруулна.',
        en: 'A sheep-herding game you play by moving your index finger in front of a webcam, racing an AI agent to fill your pen first.',
      },
      bullets: [
        { mn: 'MediaPipe-аар хурууны байрлалыг бодит хугацаанд мөрдөж, малчны хөдөлгөөн болгоно', en: "Tracks the index finger in real time with MediaPipe and maps it to the shepherd's movement" },
        { mn: 'AI агент кадр бүрт Манхэттэн зайгаар хамгийн ойр хонийг сонгож, түүн рүү чиглэнэ', en: 'The AI agent picks the nearest sheep by Manhattan distance every tick and steers toward it' },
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
      desc: {
        mn: 'Олон робот хамтран захиалга гүйцэтгэх агуулахын симуляц. Роботууд мөргөлдөхгүйгээр замаа төлөвлөж, цэнэг багасахад өөрөө цэнэглэгч рүү буцна.',
        en: 'A simulation where a robot fleet fulfils warehouse orders, planning collision-free routes and heading back to charge when batteries run low.',
      },
      bullets: [
        { mn: 'Олон агентын зам төлөвлөлт (MAPF) — мөргөлдөөн, түгжрэлээс сэргийлж замаа дахин тооцоолно', en: 'Multi-agent pathfinding (MAPF) with live re-routing to avoid collisions and deadlocks' },
        { mn: 'Сул роботод даалгавар хуваарилах; робот бүр төлөвийн машинаар (FSM) ажиллана', en: 'Dispatches tasks to idle robots; each robot runs its own finite state machine' },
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
      desc: {
        mn: 'Аркад маягийн ухах тоглоомыг эхнээс нь бичсэн. Элс ухаж алт цуглуулна; доороос нь ухвал алт унаж, мангасыг дарж болно.',
        en: 'An arcade-style digging game written from scratch: tunnel through sand, collect gold, and drop falling gold on the monsters chasing you.',
      },
      bullets: [
        { mn: 'Мангасууд кадр бүрт Dijkstra-аар тоглогч хүртэлх хамгийн богино замыг дахин олно', en: 'Monsters re-run Dijkstra every frame to find the shortest path to the player' },
        { mn: 'Сетка дээрх таталцал, мөргөлдөөн, дахин төрөх хугацаа', en: 'Grid physics: gravity, crush collisions and respawn timers' },
      ],
    },
  },
  {
    title: { mn: 'Хүн vs AI тоглоомууд', en: 'Player vs. AI Games' },
    featured: false,
    kind: 'Search · Adversarial AI',
    source: 'https://github.com/Tserentogtokh-B/player_vs_agent_games',
    drawing: 'boards',
    desc: {
      mn: 'Компьютер тоглож, бодож өгдөг гурван жижиг тоглоом: Икс-Оу (Minimax), 8 хавтантай оньсого (A*), 8 хатан. Тус бүр нь компьютер хамгийн сайн нүүдлийг хэрхэн хайдгийг харуулна.',
      en: 'Three small games the computer plays or solves: tic-tac-toe (Minimax), the sliding 8-puzzle (A*) and 8 Queens. Each one shows a classic way a computer searches for the best move.',
    },
    tags: ['Python', 'Minimax', 'A*'],
    cv: {
      desc: {
        mn: 'Хиймэл оюуны сонгодог хайлтын аргыг тус бүр харуулсан гурван тоглоом.',
        en: 'Three small games, each built around a classic AI search technique.',
      },
      bullets: [
        { mn: 'Икс-Оу — Minimax + Alpha-Beta тайралттай AI', en: 'Tic-tac-toe — AI using Minimax with alpha-beta pruning' },
        { mn: 'Шилжих хавтан (8-puzzle) — A* хайлт', en: 'Sliding 8-puzzle — solved with A* search' },
        { mn: '8 хатан — төлөвийн хайлт, зөрчлийг тайрах', en: '8 Queens — state-space search with constraint pruning' },
      ],
    },
  },
];

/** "Бусад төслүүд" холбоос / the "more on GitHub" link. */
export const moreProjectsUrl = 'https://github.com/Tserentogtokh-B?tab=repositories';
