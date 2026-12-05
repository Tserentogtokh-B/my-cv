# Батбаяр Цэрэнтогтох — Portfolio · CV

**Сайт:** https://tserentogtokh-b.github.io/my-cv/ · **English:** https://tserentogtokh-b.github.io/my-cv/?lang=en

Backend хөгжүүлэгч, МУИС-ийн Компьютерын ухааны 4-р түвшний оюутан. Энэ репо нь миний portfolio болон CV-ийн эх код.

## Бүтэц

| Файл | Юу вэ |
| --- | --- |
| `index.html` | Бүх сайт нэг файлд: HTML, CSS, JS. Монгол/Англи хоёр хэлтэй (`lang="mn"` / `lang="en"`). |
| `cv-mn.pdf`, `cv-en.pdf` | Сайтын "CV" товчоор татагдах PDF. `index.html`-ийг өөрчилсний дараа дахин үүсгэнэ (доор). |
| `assets/` | Зураг, favicon, social preview (`og.jpg`), төслүүдийн screenshot. |
| `cv_tserentogtokh.html` | Хуучин холбоосыг шинэ хуудас руу шилжүүлнэ. |

## Засах

* Текст: `index.html`-д текст бүр хоёр удаа байна — `<span lang="mn">…</span><span lang="en">…</span>`. Хоёуланг нь засна.
* Шинэ төсөл: `<article class="proj …">` блокийг хуулж, зургаа `assets/projects/` руу хийнэ (960px өргөн `.webp`).
* Хэвлэх: хөтөч дээр `Ctrl + P` дарахад A4 CV болж хэвлэгдэнэ (цэс, товч, зураг нуугдана).

## PDF-ийг дахин үүсгэх (Windows, Microsoft Edge)

```powershell
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$page = (Resolve-Path index.html).Path -replace '\','/'
& $edge --headless --disable-gpu --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="$PWD\cv-mn.pdf" "file:///$page"
& $edge --headless --disable-gpu --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="$PWD\cv-en.pdf" "file:///$page?lang=en"
```
