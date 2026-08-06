# 🎓 Premier Schools Exhibition (PSE) 2025 — Landing Page

> **Pixel-Perfect, Accessible & Responsive Web Application for India's Biggest School Fair**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Accessibility](https://img.shields.io/badge/WCAG_2.2-AA_Compliant-2e7d32?style=for-the-badge)](https://www.w3.org/WAI/standards-guidelines/wcag/)
[![Responsive](https://img.shields.io/badge/Responsive-Mobile_First-007acc?style=for-the-badge)](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design)

---

## 📌 Project Overview

The **Premier Schools Exhibition (PSE)** landing page is a high-converting, state-of-the-art web application built for the 22nd Edition of Gurugram's largest school admissions fair. 

Designed with pixel-perfect accuracy, modern design tokens, smooth micro-animations, and full cross-device responsiveness, this application showcases top educational institutions to prospective parents across India.

---

## ✨ Key Features

### 1. 🔄 Dynamic Scroll-Responsive Navbar
- **Header Motion Transformation**: Starts with a dark navy background (`#0B0428`) over the hero area and smoothly transitions on scroll to a solid white header (`#FFFFFF`) with a bottom drop-shadow.
- **Split-Icon CTA Button**: The header CTA transforms dynamically into a split button `[ ↗ | REGISTER NOW ]` with a dark navy icon box on scroll.

### 2. 🚀 Interactive Hero & Enquiry Form
- **Multi-Track Image Grid**: Dual-axis animated vertical image columns creating a lively backdrop of school activities.
- **Lead Generation Form**: Fully validated interactive form (`Parent Name`, `Phone Number`, `Grade Selection`) with instant feedback and visual submission cues.

### 3. 🏆 Single-Line Social Proof Metrics ("By the Numbers")
- **Custom SVG Laurel Wreaths**: Custom-rendered golden leaf wreaths encapsulating key event metrics (*1M+ Parents*, *22+ Years of Legacy*, *500+ Schools*, *17+ Cities*).
- **Single-Line Horizontal Layout**: Centered 4-column inline flex layout with subtle gradient dividers across desktop viewports.

### 4. 🏫 Continuous Participating Schools Marquee
- **Infinite Dual-Row Logo Ticker**: Smooth CSS marquee animation showcasing 30+ leading school brands (DPS, Ryan, GD Goenka, Pathways, etc.) with pause-on-hover interaction.

### 5. 🎯 "Choose the School" & Exhibition Highlights
- **Interactive School Cards**: Category-filtered card grid with overlay gradients and spring-hover effects.
- **Exhibition Highlights Slider**: Touch-enabled carousel highlighting key features like 1-on-1 counselor interactions, fee discounts, and boarding school showcases.

### 6. ♿ Full WCAG 2.2 AA Accessibility & SEO Optimization
- Semantic HTML5 structure (`<header>`, `<main>`, `<section>`, `<footer>`).
- Screen reader-accessible ARIA labels, skip-to-content navigation link, and keyboard focus states (`:focus-visible`).
- Complete Open Graph and Twitter card meta tags for rich social sharing.

---

## 🛠️ Technology Stack

- **Markup**: Semantic HTML5 with BEM naming convention.
- **Styling**: Vanilla CSS3 using custom CSS variables (Design Tokens), Flexbox, CSS Grid, and fluid typography (`clamp()`). *No CSS framework dependencies*.
- **Scripts**: ES6+ Vanilla JavaScript for scroll detection, counter animations, interactive sliders, and form validation.
- **Build & Development**: Node.js & Vite dev server.

---

## 📁 Repository Structure

```text
premier-schools-exhibition/
├── assets/
│   └── images/              # Optimized web images & hero photos
├── css/
│   ├── main.css             # Global tokens, reset, typography & container styles
│   ├── navbar.css           # Header & scroll transformation styles
│   ├── hero.css             # Hero layout, venue card & form styles
│   ├── stats.css            # Single-line stats & laurel wreath styles
│   ├── schools.css          # Continuous marquee carousel styles
│   ├── choose-school.css    # School category card grid styles
│   ├── exhibition.css       # Highlights slider styles
│   ├── pre-schedule.css     # Event schedule styles
│   └── footer.css           # Footer & copyright styles
├── js/
│   └── main.js              # Navbar scroll observer, counters & form handler
├── index.html               # Main application entry point
├── package.json             # Node.js dependencies & scripts
└── README.md                # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16.0.0 or higher recommended)
- `npm` package manager

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/premier-schools-exhibition.git
   cd premier-schools-exhibition
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start local development server:**
   ```bash
   npm run dev
   ```

4. **Open in Browser:**
   Navigate to `http://localhost:3000` to view the application live.

---

## 🎨 Design System & Color Tokens

| Token Name | Hex Code | Usage |
| :--- | :--- | :--- |
| `--color-bg-primary` | `#1F0038` | Deep Purple Background |
| `--color-navy` | `#1A1A6E` | Primary Brand Navy |
| `--color-accent-gold` | `#E5A823` | Accent Gold & Highlights |
| `--color-bg-light` | `#F8F6FF` | Light Lavender Background |
| `--color-text-dark` | `#1A0A2E` | Body Heading Text |

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.
