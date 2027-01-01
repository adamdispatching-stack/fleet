# CMJ Heavy-Duty Masterclass

Semi truck maintenance course and fleet tools for CMJ. Live at https://fleet-prod.up.railway.app

- `index.html` – the course: 43 chapters in 9 levels
- `course/` – newer course modules, one job per file:
  - `questions.js` reasoning questions with a reason for every answer
  - `cases-data.js`, `cases.js` interactive diagnostic cases (add a case by adding to the data file)
  - `diagrams.js` diagrams and try-it-yourself walk-throughs
  - `practical.js` extra task sheets and supervisor sign-off
  - `exam.js` final knowledge exam and required review
  - `review.js` **review dates**: update `REV` when a chapter is checked against sources or reviewed by a technician
- `model.html` – 3D truck (`vendor/three` holds its 3D library, MIT license)
- `recruiting.html`, `onboarding.html`, `onboarding-oo.html`, `lease.html`, `shops.html`
- `server.js` – small web server. Only pages, `img/`, `course/` and `vendor/` are public.

Run locally: `npm start`, then open http://localhost:3000. Publish: double-click `deploy.bat`.

The course is educational. A certified technician has not reviewed it yet.

## 3D truck page (`/model`)

- `model.html`: the 3D truck, animations and screens.
- `course/model-kb.js`: per-part knowledge (why, warning signs, STOP notes, linked parts).
- `course/model-more.js`: inside-the-engine parts, extra flows, dash lights, tour, quiz questions.
- `course/model-shapes.js`: the realistic part shapes and metal surfaces.
- `course/links3d.js`: the "See it in 3D" links under each chapter title.
- Direct links: `/model#dpf`, `/model#flow-air`, `/model#light-def`, `/model#tour`, `/model#pretrip`.

## Design

- `site.css`: the look of every page (colors, type, spacing). Loaded last, so change the design here.
- `site.js`: the menu at the top of every page and the light/dark switch. Add or rename menu links in `LINKS`.
- One accent color (blue) for things you can press. Red, amber and green are only for warnings and results.
