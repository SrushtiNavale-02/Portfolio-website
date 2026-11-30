# Personal Portfolio Website

A clean, minimalist personal portfolio website built with **HTML5**, **CSS3**, and **vanilla JavaScript** to showcase my web development projects, technical skills, and academic background.

## Live Demo
- **Live Site:** https://srushtinavale-02.github.io/Portfolio-website/ 
---

## Features
- **Light & Dark Mode Toggle:** Seamless theme switching with `localStorage` persistence so the user's preferred theme stays active across page reloads[cite: 5].
- **Responsive Design:** Built using CSS Grid (`auto-fit` and `minmax`) and Flexbox with mobile media queries so the layout adapts smoothly across desktop, tablet, and smartphone screens[cite: 3, 4].
- **Dynamic Footer Year:** Automatically updates the copyright year using JavaScript's `Date` object[cite: 5].
- **Project Showcase:** Highlights live-hosted frontend web projects with quick links to live demos and GitHub repositories.

---

## Tech Stack
- **HTML5:** Semantic structure (`<nav>`, `<section>`, `<footer>`)
- **CSS3:** Custom styling, CSS Grid, Flexbox, transitions, and responsive media queries[cite: 3, 4]
- **JavaScript (ES6):** DOM manipulation, event listeners, `classList` toggling, and `localStorage`[cite: 5]

---

## Project Structure
```text
├── index.html      # Main HTML structure and page sections
├── style.css       # Styling, responsive layout, and dark mode overrides
├── script.js       # Theme toggle logic, localStorage, and dynamic footer year
└── README.md       # Project documentation
