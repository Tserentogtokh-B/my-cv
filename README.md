# Батбаяр Цэрэнтогтох — Portfolio · CV

**Сайт:** https://tserentogtokh.dev/ · **English:** https://tserentogtokh.dev/?lang=en

Backend хөгжүүлэгч, МУИС-ийн Компьютерын ухааны 4-р түвшний оюутан. Энэ репо нь миний portfolio болон CV-ийн эх код. GitHub Pages-ээр (`main` салбар, `CNAME`) шууд нийтлэгдэнэ — build алхам байхгүй.

## Бүтэц

| Файл | Юу вэ |
| --- | --- |
| `index.html` | Portfolio сайт. Монгол/Англи хоёр хэлтэй: текст бүр `<span lang="mn">…</span><span lang="en">…</span>` хэлбэрээр хоёр удаа байна. |
| `assets/css/site.css` | Сайтын загвар (өнгө, фонт, layout). Хөдөлгөөн бүхэлдээ JS-д. |
| `assets/css/fonts.css` | Өөрөө байршуулсан фонтууд: Geologica (variable) + JetBrains Mono. `cyrillic-ext` нь Ү ү Ө ө-г агуулна. |
| `assets/js/main.js` | Бүх animation, хэл солих, accordion, имэйл slider. |
| `assets/js/portrait.js` | Hero-ийн WebGL портрет: 8×8 Bayer dither, хулганы доор жинхэнэ зураг харуулах линз. |
| `assets/vendor/` | GSAP 3.15 (ScrollTrigger, SplitText, ScrambleText, Draggable, MotionPath) + Lenis 1.3. CDN-гүй. |
| `cv.html` | Хэвлэх CV хуудас (A4). `cv-mn.pdf`, `cv-en.pdf` эндээс үүснэ. |
| `cv-mn.pdf`, `cv-en.pdf` | Сайтын "CV" товчоор татагдах PDF (2 хуудас). |
| `assets/projects/` | Төслийн screenshot-ууд (`.webp`). |
| `cv_tserentogtokh.html` | Хуучин холбоосыг шинэ хуудас руу шилжүүлнэ. |

## Animation-ууд

- **Intro:** header, портрет, тэмдэглэгээнүүд дараалан гарч ирнэ; гарчгийн мөрүүд доороос (SplitText mask), тоонууд 0-оос тоологдоно.
- **Портрет:** WebGL shader зургийг 1-bit dither болгож, бүдүүн пикселээс нарийн руу «тодорно». Хулгана/хуруугаар хүрэхэд линзний дотор өнгөт зураг харагдана.
- **Hero grid:** хулганы ойролцоо торны шугам тодорно; тэмдэглэгээнүүд parallax-аар хөдөлнө.
- **Ticker:** төгсгөлгүй гүйдэг, scroll-ын хурд, чиглэлийг дагаж хурдсана/буцна.
- **Smooth scroll:** Lenis + ScrollTrigger.
- **Гарчиг:** `/about` шошго scramble хийгдэж, гарчиг мөр мөрөөрөө гарна.
- **Систем diagram:** Client → API → PostgreSQL / Model → Dashboard замаар пакетууд гүйнэ (MotionPath).
- **Төслүүд:** зураг inset-ээс нээгдэж (clip-path scrub), screenshot дотроо parallax-аар гүйнэ; хулганын дэргэд «Сайт үзэх» бөмбөлөг.
- **Тоглоомын самбар:** 8 хатан унаж, X/O зурагдана.
- **Timeline:** уншихын хэрээр шугам зурагдана.
- **Контакт:** том үг солигдоно; slider-ийг гулсуулж (эсвэл дарж) имэйлээ харуулна.
- **Footer:** эргэлддэг тойрог текст, Улаанбаатарын цаг.

`prefers-reduced-motion` асаалттай үед smooth scroll, scroll animation, давтагдах хөдөлгөөн бүгд унтарна. JavaScript ажиллахгүй үед бүх агуулга шууд харагдана.

## Засах

- **Текст:** `index.html`-д хоёр хэлийг хоёуланг нь засна.
- **Шинэ том төсөл:** `<article class="case">` блокийг хуулна. Жижиг төсөл бол `.mini-grid` доторх `<article>`-ийг хуулна. Зургийг `assets/projects/` руу `.webp` хэлбэрээр (1200–1440px өргөн) хийнэ.
- **CV-ийн агуулга:** `cv.html`-ийг засаад PDF-ээ дахин үүсгэнэ.

## Локалаар ажиллуулах

`file://`-ээр нээхэд фонт ачаалагдахгүй байж магадгүй тул жижиг сервер ашиглана:

```powershell
python -m http.server 8000   # http://localhost:8000
```

## PDF-ийг дахин үүсгэх (Windows, Microsoft Edge)

Дээрх сервер ажиллаж байхад:

```powershell
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
& $edge --headless --disable-gpu --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="$PWD\cv-mn.pdf" "http://localhost:8000/cv.html"
& $edge --headless --disable-gpu --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="$PWD\cv-en.pdf" "http://localhost:8000/cv.html?lang=en"
```

## Лиценз

GSAP нь [GSAP Standard License](https://gsap.com/standard-license)-тэй (үнэгүй), Lenis нь MIT.
