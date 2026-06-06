# Fairuz Rohman — Cybersecurity Portfolio

Personal portfolio website built with vanilla HTML, CSS, and JavaScript.
Showcasing cybersecurity projects, achievements, and interests.

## Tech Stack

- **Tailwind CSS** (Play CDN) — Utility-first CSS framework without build step
- **Google Fonts** — Poppins (body) + JetBrains Mono (terminal)
- **Vanilla JavaScript** — No frameworks, zero external dependencies
- **Inline SVGs** — All icons embedded as SVG paths, no icon library required
- **GitHub Pages** — Static hosting, zero configuration

## Features

- Responsive design (mobile, tablet, desktop + landscape orientation)
- Glassmorphism UI cards with gradient glow hover effects
- Animated particles canvas (auto-pauses when tab is hidden)
- Typewriter hero text cycling through 6 roles
- Scroll reveal with staggered card animations
- Interactive terminal CLI simulation
- Custom gradient scrollbar
- Keyboard accessible with visible focus ring
- Touch device support with active-state feedback
- Every line of code documented with inline comments

## Project Structure

```
/
├── index.html    — Semantic HTML5 markup with inline SVGs
├── style.css     — Glassmorphism, animations, responsive media queries
├── main.js       — Typewriter, particles, scroll reveal, nav active state
└── README.md     — Project documentation
```

## Sections Overview

| Section      | Description                                          |
|--------------|------------------------------------------------------|
| Hero         | Full-screen welcome with typewriter role rotation    |
| About        | Bio + 8 learning badges in responsive 2-column grid  |
| Interests    | 3 hobby cards (Anime & Manga, Music, Minecraft)      |
| Achievements | 4 competition awards with medal icons                |
| Projects     | 3 current projects (AI, Homelab, Minecraft infra)    |
| Terminal     | Simulated CLI showing whoami, nickname, motto, uptime|

## Color Palette

| CSS Variable          | Value                             | Usage                     |
|-----------------------|-----------------------------------|---------------------------|
| `--accent`            | `#00d4ff`                         | Primary cyan accent       |
| `--accent-rgb`        | `0, 212, 255`                     | Cyan as RGB for rgba()    |
| `--purple`            | `#7c3aed`                         | Secondary purple          |
| `--purple-rgb`        | `124, 58, 237`                    | Purple as RGB for rgba()  |
| `--glass-bg`          | `rgba(255, 255, 255, 0.05)`     | Glass card background     |
| `--glass-border`      | `rgba(255, 255, 255, 0.1)`      | Glass card border         |
| `--gradient`          | `linear-gradient(90deg, ...)`     | Cyan to purple gradient   |
| `--shadow-glow`       | `0 0 30px rgba(0, 212, 255, ..)`  | Glow shadow on hover      |
| `--shadow-soft`       | `0 8px 32px rgba(0, 0, 0, ...)`   | Default card shadow       |
| `--transition-fast`   | `0.3s ease`                       | Transition speed          |