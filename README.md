<h1 align="center"><img alt="IMPACTLY Logo" src="./Frontend/src/assets/logo.svg" width="300px" /></h1>
<p align="center"><strong>Together, We Create Impact.</strong></p>

## :bookmark: Table of contents
- [About IMPACTLY](#clipboard-about-the-project)
- [Built With](#hammer-built-with)
- [Getting Started](#rocket-getting-started)
  - [Prerequisites](#heavy_check_mark-prerequisites)
  - [Installation & Running](#gear-installation)
- [Architecture & Routes](#computer-usage)
- [License](#information_source-license)

## :clipboard: About IMPACTLY
<p align="justify">
IMPACTLY is a modern, production-grade social impact platform connecting grassroots changemakers, verified non-profits, and passionate communities to fund, organize, and execute transformative initiatives with radical transparency.
</p>
<p align="justify">
With dedicated authenticated dashboards, milestone tracking, verified organization listings, and intuitive initiative management, IMPACTLY turns collective empathy into measurable, real-world impact.
</p>

## :hammer: Built With
- [Node.js](https://nodejs.org/en/) & [Express](https://expressjs.com/)
- [SQLite](https://www.sqlite.org/) & [Knex.js](https://knexjs.org/)
- [React](https://reactjs.org/) & [Bun](https://bun.sh/)
- [Feather Icons](https://feathericons.com/)

## :rocket: Getting Started

### :heavy_check_mark: Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [Bun](https://bun.sh/) (v1.0+) or npm

### :gear: Installation & Running

1. **Start the Backend API server:**
```bash
cd Backend
node src/index.js
# API starts at http://localhost:3333
```

2. **Start the Frontend Application:**
```bash
cd Frontend
bun serve.js
# Web app runs at http://localhost:3000
```

## :computer: Architecture & Routes
- `/`: Redesigned Landing Page with Hero, Stats, Features, About, Community Highlights, Testimonials, and Contact sections.
- `/login`: Dedicated two-column Sign In page with email/username authentication and show/hide password toggle.
- `/register`: Dedicated registration page with password strength indicator, validation, and terms agreement.
- `/dashboard`: Authenticated changemaker dashboard with activity statistics, initiative management, and profile settings.
- `/initiatives/new`: New initiative creation form with funding targets and impact categories.

---
&copy; IMPACTLY. Together, We Create Impact.
