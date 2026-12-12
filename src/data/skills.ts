// ─────────────────────────────────────────────────────────────
// Ур чадвар. Сайт болон CV тус тусдаа жагсаалттай (CV дээр арай дэлгэрэнгүй).
// Skills. The site and the CV each have their own list.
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

/** CV. `icon` is the small symbol before the group name; `wide` spans two columns. */
export const cvSkills: (SkillGroup & { icon: string; wide?: boolean })[] = [
  {
    icon: '</>',
    name: s('Програмчлалын хэл', 'Programming languages'),
    items: [s('C / C++'), s('JavaScript'), s('HTML / CSS'), s('SQL'), s('Python'), s('TypeScript'), s('Java')],
  },
  {
    icon: '⇄',
    name: s('Backend, веб', 'Backend & web'),
    items: [
      s('PostgreSQL'), s('PostGIS'), s('Django / DRF'), s('FastAPI'), s('Flask'), s('Celery'), s('React / Next.js'),
      s('Өгөгдлийн сан', 'Database design'), s('JSON Web Token (JWT)'), s('TCP/IP'), s('Веб тест', 'Web testing'),
      s('Вебсайт оновчлол', 'Website optimization'), s('Вебсайтын шинжилгээ', 'Web analytics'),
    ],
  },
  {
    icon: '◎',
    name: s('Машин сургалт, өгөгдөл', 'ML & data'),
    items: [
      s('Машин сургалт', 'Machine learning'), s('ML алгоритм', 'ML algorithms'), s('XGBoost · Random Forest'), s('Google Earth Engine'),
      s('ГМС, зайнаас тандан судлал', 'GIS & remote sensing'), s('OpenCV'), s('MediaPipe'),
      s('Өгөгдөл бэлтгэх, цэвэрлэх', 'Data preparation & cleaning'), s('Өгөгдлийн шинжилгээ', 'Data analysis'), s('Өгөгдөл дүрслэл', 'Data visualization'),
    ],
  },
  {
    icon: '∑',
    name: s('Алгоритм, математик', 'Algorithms & math'),
    items: [
      s('Өгөгдлийн бүтэц, алгоритм', 'Data structures & algorithms'), s('A* · Dijkstra · Minimax'), s('Multi-agent pathfinding'),
      s('Статистик', 'Statistics'), s('Магадлалын онол', 'Probability theory'), s('Математик загварчлал', 'Mathematical modeling'),
    ],
  },
  {
    icon: '▤',
    name: s('Хэрэгсэл, оффис', 'Tools & office'),
    items: [
      s('Git & GitHub'), s('Docker'), s('GitHub Actions CI'), s('Pygame'), s('Tkinter'), s('PowerPoint'), s('Excel'), s('Word'),
      s('AI хэрэгслийг зохистой ашиглах', 'Responsible use of AI tools'),
    ],
  },
  {
    icon: 'Aa',
    name: s('Гадаад хэл', 'Languages'),
    items: [s('Монгол', 'Mongolian'), s('Англи', 'English')],
    levels: [s('Эх хэл', 'Native'), s('Ахисан дунд шат', 'Upper-intermediate')],
  },
  {
    icon: '✦',
    wide: true,
    name: s('Хувийн ур чадвар', 'Soft skills'),
    items: [
      s('Үйлчлүүлэгчтэй харилцах', 'Client communication'), s('Асуудал шийдвэрлэх', 'Problem solving'), s('Багаар ажиллах', 'Teamwork'),
      s('Баг хамт олонтой харилцах', 'Team communication'), s('Харилцааны чадвар', 'Communication'), s('Анхааралтай сонсох', 'Active listening'),
      s('Ярих, илтгэх', 'Public speaking'), s('Тайлан бэлтгэх', 'Report writing'), s('Цагийн менежмент', 'Time management'),
      s('Дасан зохицох', 'Adaptability'), s('Эерэг хандлага', 'Positive attitude'),
    ],
  },
  {
    icon: '♡',
    name: s('Сонирхол, спорт', 'Interests & sports'),
    items: [
      s('AI / ML'), s('Сагсан бөмбөг', 'Basketball'), s('Гар бөмбөг', 'Volleyball'), s('Шатар', 'Chess'), s('Визуал контент', 'Visual content'),
      s('Аялал', 'Travel'), s('Ууланд алхах', 'Hiking'), s('Ном унших', 'Reading'),
    ],
  },
];
