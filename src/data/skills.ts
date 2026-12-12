// ─────────────────────────────────────────────────────────────
// Сайтын "Ур чадвар, хэрэгсэл" хэсэг. CV-ийн ур чадвар → src/data/cv.ts.
// Skills shown on the site. The CV has its own short list in cv.ts.
// ─────────────────────────────────────────────────────────────
import type { Text } from './types';

export type SkillGroup = {
  name: Text;
  items: Text[];
  /** Spoken languages: each item gets a level badge. */
  levels?: Text[];
};

const s = (mn: string, en?: string): Text => ({ mn, en });

/** Сайт / the site (section "Ур чадвар, хэрэгсэл"). `dots` are the coloured squares on the right. */
export const siteSkills: (SkillGroup & { dots: string[] })[] = [
  {
    name: s('Програмчлалын хэл', 'Languages'),
    items: [s('C / C++'), s('Python'), s('JavaScript'), s('TypeScript'), s('Java'), s('SQL'), s('HTML / CSS')],
    dots: ['orange'],
  },
  {
    name: s('Backend, веб', 'Backend & web'),
    items: [
      s('Django / DRF'), s('FastAPI'), s('Flask'), s('Celery'), s('PostgreSQL'), s('PostGIS'), s('React / Next.js'), s('JWT'), s('TCP/IP'),
      s('Өгөгдлийн сангийн загвар', 'Database design'), s('Веб тест, оновчлол', 'Web testing & optimization'),
    ],
    dots: ['orange', 'blue'],
  },
  {
    name: s('Машин сургалт, өгөгдөл', 'ML & data'),
    items: [
      s('PyTorch'), s('scikit-learn'), s('Нейрон сүлжээ (CNN, Transformer)', 'Neural networks (CNN, Transformer)'), s('XGBoost'), s('Random Forest'), s('Google Earth Engine'), s('ГМС, зайнаас тандан судлал', 'GIS & remote sensing'), s('OpenCV'), s('MediaPipe'),
      s('Өгөгдөл бэлтгэх, цэвэрлэх', 'Data preparation & cleaning'), s('Шинжилгээ, дүрслэл', 'Analysis & visualization'),
    ],
    dots: ['blue', 'pink'],
  },
  {
    name: s('Алгоритм, математик', 'Algorithms & math'),
    items: [
      s('Өгөгдлийн бүтэц, алгоритм', 'Data structures & algorithms'), s('A* · Dijkstra · Minimax'), s('Multi-agent pathfinding'),
      s('Статистик, магадлал', 'Statistics & probability'), s('Математик загварчлал', 'Mathematical modeling'),
    ],
    dots: ['yellow'],
  },
  {
    name: s('Хэрэгсэл', 'Tools'),
    items: [
      s('Git & GitHub'), s('Docker'), s('GitHub Actions CI/CD'), s('Azure VM'), s('Linux'), s('Pygame'), s('Tkinter'), s('Excel · Word · PowerPoint'),
      s('AI хэрэгслийг зохистой ашиглах', 'Responsible use of AI tools'),
    ],
    dots: ['green'],
  },
  {
    name: s('Гадаад хэл', 'Spoken languages'),
    items: [s('Монгол', 'Mongolian'), s('Англи', 'English')],
    levels: [s('эх хэл', 'native'), s('ахисан дунд', 'upper-intermediate')],
    dots: ['pink'],
  },
  {
    name: s('Хувийн ур чадвар', 'Soft skills'),
    items: [
      s('Асуудал шийдвэрлэх', 'Problem solving'), s('Багаар ажиллах', 'Teamwork'), s('Үйлчлүүлэгчтэй харилцах', 'Client communication'),
      s('Анхааралтай сонсох', 'Active listening'), s('Илтгэх', 'Public speaking'), s('Тайлан бичих', 'Report writing'),
      s('Цагийн менежмент', 'Time management'), s('Дасан зохицох', 'Adaptability'),
    ],
    dots: ['yellow', 'green'],
  },
  {
    name: s('Сонирхол', 'Interests'),
    items: [
      s('AI / ML'), s('Шатар', 'Chess'), s('Сагсан бөмбөг', 'Basketball'), s('Гар бөмбөг', 'Volleyball'),
      s('Аялал, ууланд алхах', 'Travel & hiking'), s('Визуал контент', 'Visual content'), s('Ном унших', 'Reading'),
    ],
    dots: ['orange', 'pink'],
  },
];
