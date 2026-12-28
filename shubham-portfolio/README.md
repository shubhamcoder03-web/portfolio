# Shubham Rawat: portfolio

## Run in VS Code
1. Install Node.js (version 20 or 22 LTS).
2. Unzip, then File > Open Folder > shubham-portfolio.
3. Terminal > New Terminal, then:
   npm install
   npm run dev
4. Open the address shown (usually http://localhost:5173).
Production build: `npm run build`, then `npm run preview`.

## Before publishing
- src/data/portfolio.js: email, GitHub, LinkedIn, projects and repo links.
- public/resume.pdf: replace with your real resume (same file name).
- public/*.svg: replace with project screenshots.

## Structure
- index.html: page shell and fonts
- src/main.jsx: starts React; src/App.jsx: section order
- src/index.css: global styles and reusable classes
- src/data/portfolio.js: your content
- src/components/: Navbar, Hero, About, Skills, Projects, Resume (education timeline), Contact, Footer, Section (heading and scroll animation)
- public/: resume and images
- tailwind, postcss, vite config files: build setup
