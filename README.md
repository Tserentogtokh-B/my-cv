# Батбаяр Цэрэнтогтох — Portfolio · CV

**Сайт:** https://tserentogtokh.dev/ · **English:** https://tserentogtokh.dev/?lang=en · **CV:** https://tserentogtokh.dev/cv.html

[Astro](https://astro.build) дээр хийсэн. Build хийхэд энгийн HTML/CSS/JS гарна. `main` руу push хийхэд GitHub Actions сайтыг өөрөө build хийгээд GitHub Pages руу гаргана.

## Юуг хаанаас засах вэ

**Ихэнх тохиолдолд зөвхөн `src/data/` доторх файлуудыг засна.** Сайт болон CV хоёулаа эндээс уншдаг.

| Засах зүйл | Файл |
| --- | --- |
| Нэр, имэйл, утас, GitHub, "Миний тухай" жагсаалт | `src/data/profile.ts` |
| Hero-ийн өгүүлбэр, зурагны хажуугийн шошго, "Миний тухай" текст | `src/data/about.ts` |
| **CV**: мэргэжил, танилцуулга, ур чадвар, хэл, сонирхол, хэдэн төсөл, зураг харуулах эсэх | `src/data/cv.ts` |
| Hero-ийн 4 тоо, "Сүүлийн үед" гүйдэг мөр | `src/data/highlights.ts` |
| Ажлын туршлага | `src/data/experience.ts` |
| **Төслүүд** (сайт + CV) | `src/data/projects.ts` |
| Шагнал, боловсрол, сертификат | `src/data/milestones.ts` |
| Ур чадвар (сайт) | `src/data/skills.ts` |
| Өнгө, фонт, хэмжээ, layout | `public/assets/css/site.css` (CV: `public/assets/css/cv.css`) |
| Animation, хэл солих, slider | `public/assets/js/main.js` |
| Hero-ийн dither портрет | `public/assets/js/portrait.js` |
| Хэсгийн бүтэц, гарчиг, товчлуурын бичвэр | `src/components/site/*.astro` (CV: `src/components/cv/*.astro`) |

### Хоёр хэл

Текст бүр `{ mn: '…', en: '…' }` хэлбэртэй. Хоёр хэл дээр адилхан бол `en`-ийг орхиж болно: `{ mn: 'Docker' }`.
Текст дотор `<strong>тод</strong>`, `<em>онцлох</em>`, `<span class="muted">саарал</span>` ашиглаж болно.

### Шинэ төсөл нэмэх

1. Screenshot-оо `public/assets/projects/` руу `.webp` хэлбэрээр (1200–1440px өргөн) хийнэ.
2. `src/data/projects.ts` дотор байгаа төслийн блокийг хуулж, агуулгыг нь солино.
   - `featured: true` бол сайт дээр том карт, `false` бол жижиг карт.
   - `source`-ийг орхивол "Эх код хаалттай" гэж гарна.
   - `cv: { bullets, stack }` нь CV дээрх товч 2 мөр. CV зөвхөн эхний 4 төслийг хэвлэнэ, тиймээс хамгийн сайн төслөө жагсаалтын эхэнд тавь.

### Шинэ ажил нэмэх

`src/data/experience.ts` дотор Rookie Systems-ийн блокийг хуулж жагсаалтын эхэнд нэмнэ. Эхнийх нь сайт дээр нээлттэй харагдана.

## Компьютер дээрээ ажиллуулах

Эхний удаа (Node.js 22+ хэрэгтэй):

```powershell
npm install
```

Засахдаа ажиллуулж байх. Файл хадгалах бүрд http://localhost:4321 өөрөө шинэчлэгдэнэ:

```powershell
npm run dev
```

Build хийж шалгах (`dist/` руу гарна):

```powershell
npm run build
npm run preview
```

## CV PDF шинэчлэх

CV-ийн агуулгыг өөрчилсний дараа (Edge эсвэл Chrome хэрэгтэй):

```powershell
npm run pdf
```

`public/cv-mn.pdf`, `public/cv-en.pdf` дахин үүснэ. Тэднийг commit хийгээд push хийнэ.

CV нь **яг нэг A4 хуудас** байх ёстой. Текст нэмсний дараа хуудасны тоог шалга:

```powershell
pdfinfo public\cv-en.pdf | Select-String Pages
```

2 болсон бол bullet-ээ богиносго (нэг bullet нэг мөрөнд багтах нь хамгийн сайн).

CV-ийн зарчим (рекрутер, ATS системийн шаардлагаас):
- Нэг хуудас, нэг bullet нэг мөр, үйл үгээр эхэлж, боломжтой бол тоо баримттай (92.1%, 15 мин).
- Ур чадварыг текстээр бичнэ (оноо, шугамаар биш). ATS систем зургийг уншдаггүй.
- Үндсэн багана HTML дотор эхэнд байрлана, тэгэхээр PDF-ээс хуулсан текст хэсэг хэсгээрээ зөв дарааллаар гарна.
- Холбоосууд PDF дотор дарж болохоор байна.
- Зураг: Монгол, Ази, Европын ихэнх оронд хэвийн. АНУ, Их Британи, Канад руу илгээхдээ `cvShowPhoto = false` болго.

## Нийтлэх

```powershell
git add -A
git commit -m "Update portfolio"
git push origin main
```

GitHub Actions (`.github/workflows/deploy.yml`) 1–2 минутын дотор сайтыг шинэчилнэ. Явцыг repo-ийн **Actions** tab-аас харна.
Анх нэг удаа: repo **Settings → Pages → Source**-ийг **GitHub Actions** болгосон байх ёстой.

## Бүтэц

```
src/
  data/            ← агуулга (энийг голчлон засна)
  components/
    site/          ← сайтын хэсгүүд: Header, Hero, About, Work, Contact…
    cv/            ← CV хуудасны хэсгүүд
    drawings/      ← гараар зурсан SVG (8 хатан + Икс-Оу)
    T.astro        ← хоёр хэлтэй текст хэвлэгч
  layouts/         ← <head> (title, SEO, фонт, script)
  pages/
    index.astro    → index.html (portfolio)
    cv.astro       → cv.html (хэвлэх CV)
public/            ← өөрчлөгдөхгүй хуулагдах файлууд: зураг, фонт, CSS, JS, PDF, CNAME
scripts/make-pdf.mjs
```

## Лиценз

GSAP нь [GSAP Standard License](https://gsap.com/standard-license)-тэй (үнэгүй), Lenis нь MIT.
