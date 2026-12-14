# Avotra Niaina Rakotoson - Personal Portfolio 🚀

A modern, responsive portfolio website built with **Vue.js 3** and **Tailwind CSS**. This project showcases my experience, skills, and projects as a Software Engineer specialized in building scalable systems.

🚀 **Live Demo:** [https://website-five-psi-78.vercel.app/](https://website-five-psi-78.vercel.app/)

![Vue.js](https://img.shields.io/badge/vuejs-%2335495e.svg?style=for-the-badge&logo=vuedotjs&logoColor=%234FC08D)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)

## ✨ Features

- **🎨 Modern UI/UX**: Clean, glassmorphism-inspired design with smooth transitions.
- **🌓 Dark/Light Mode**: Fully supported theme toggle with persistent preference.
- **📱 Responsive Design**: Optimized for mobile, tablet, and desktop devices.
- **⚡ Fast Performance**: Powered by Vite for lightning-fast HMR and building.
- **📨 Contact Modal**: Integrated contact form with validation and animations.
- **📄 Resume Download**: Easy access to download the CV directly.
- **🔍 Interactive Sections**:
  - Experience Timeline with detailed role descriptions.
  - Project showcase with tech stack tags.
  - Skill visualization categorized by domain.

## 🛠️ Tech Stack

- **Framework**: [Vue.js 3](https://vuejs.org/) (Composition API)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide Vue Next](https://lucide.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)

## 🎨 Theming

All colors live in one file: [`src/styles/colors.css`](src/styles/colors.css).

- **Palette**: the raw colors (dark base `#1b1d22`, page background `--paper` `#f8f5fc`, …). To recolor the site, change the brand colors: `--brand` (violet `#7304c3`, buttons), `--brand-bright` (hover), `--brand-tint` (lavender `#e2cbff`) and `--brand-light` (lilac). Accents (labels, icons, numbers, lines) have their own colors: `--accent-on-dark` (fuchsia `#e879f9`) and `--accent-on-light` (deep fuchsia `#9d17a8`, readable on light backgrounds).
- **Tones**: what each kind of section looks like in light and dark mode (`tone-paper`, `tone-mist`, `tone-brand`, `tone-dark`, `tone-deep`).

Components never contain hex values; they use Tailwind classes mapped to these variables (`bg-card`, `text-fg-muted`, `border-line`, `text-accent`, `bg-cta`…). The only exception is `<meta name="theme-color">` in `index.html`, which the browser reads before any CSS loads.

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/rakotoson/website.git
   cd website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

6. **Deploy to Vercel** (Recommended)
   
   [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Frakotoson%2Fportfolio)

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ by [Avotra Niaina Rakotoson](https://github.com/rakotoson)
