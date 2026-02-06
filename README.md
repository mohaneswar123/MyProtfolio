# Mohan Eswar Puvvada – Portfolio

Modern, fast, accessible, Brittany‑Chiang inspired developer portfolio built with **React (Vite)**, **Tailwind CSS**, **Framer Motion**, and **React Icons**.

## ✨ Features
- Two‑column desktop layout: fixed left sidebar (40%) + scrollable content (60%)
- Responsive mobile layout with top nav bar
- Sections: About, Skills, Projects, Contact (email CTA + validated contact form)
- IntersectionObserver active nav highlighting
- Smooth scrolling & subtle fade‑in animations
- Project cards: thumbnail, description, tech stack, hover lift
- Skill categories as elevated cards with pill badges
- Dark navy theme (#0A192F) + teal accent (#64FFDA)

## 🛠 Tech Stack
- React 19 + Vite
- Tailwind CSS
- Framer Motion
- React Icons

## 🚀 Getting Started
```bash
npm install
npm run dev
```
Visit: http://localhost:5173 (or next available port).

### Production Build
```bash
npm run build
npm run preview
```

## � Structure
```
src/
	assets/          # SVG / image placeholders
	data/            # skills.js, projects.js
	hooks/           # useActiveSectionObserver
	sections/        # About, Skills, Projects, Contact
	App.jsx          # Layout + navigation
	main.jsx         # App bootstrap
	index.css        # Tailwind + global styles
```

## 🧩 Customization
- Update `src/data/projects.js` & `src/data/skills.js` for content
- Replace placeholder thumbnails under `src/assets/`
- Adjust theme & utilities in `tailwind.config.js`

## ♿ Accessibility
- High contrast palette
- Semantic HTML sections & headings
- Keyboard-friendly form + focus styles via Tailwind

## 📧 Contact Form
Client-side validation with optional real submissions.

### Google Sheets Integration
See the setup guide: [docs/GoogleSheetsIntegration.md](docs/GoogleSheetsIntegration.md)

#### Quick Setup (Apps Script)
- Copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT` to your Apps Script Web app URL.
- In Netlify → Environment variables, add the same `VITE_CONTACT_ENDPOINT` for production.
- Run locally:
```bash
npm install
npm run dev
```
The form will submit to your Apps Script and append rows in your sheet.

## 📄 License
Layout concept inspired by Brittany Chiang. Code released under MIT.

---
Built by **Mohan Eswar Puvvada** • Designed for performance, accessibility, and clarity.
