# AI/ML & Data Analytics Personal Portfolio Website

A modern, premium-looking, fully responsive personal portfolio website designed for an undergraduate student specializing in Artificial Intelligence, Machine Learning, and Data Analytics.

This portfolio is styled from scratch using **React** and **Vanilla CSS** (focusing on high performance, glassmorphism, responsive grids, and clean design systems) without utilizing heavy UI frame-libraries to achieve high Lighthouse audit scores.

---

## ✨ Features

- 🛸 **Premium UI Design**: A minimalist layout utilizing high-end typography, glassmorphism blur panels, subtle box-shadow depth, and dynamic backgrounds.
- 🌓 **Theme Controls**: Supported toggle to seamlessly shift between clean Light and sleek Dark modes.
- 📱 **Fully Responsive Layout**: Auto-adapts beautifully to all modern devices (mobile, tablet, laptop, and desktop).
- 🔍 **Interactive Project Showcase**: Dynamic project filters (All, GenAI, Machine Learning, NLP & Recommendation) built in React.
- ⚡ **Lightweight Placeholders**: Renders lightning-fast, high-resolution SVG project gradients instead of heavy network image assets.
- 📈 **Interactive GitHub Activity Calendar**: A simulated contributions calendar graph with interactive cell tooltips and repository stats.
- 🧬 **Skill Tooltips**: Detail descriptions and mastery badges shown when hovering over technical skill badges.
- 📧 **Validated Contact Form**: Full client-side input validation and dynamic success submission feedback.
- 📄 **ATS-Friendly Resume Download**: Ready-to-go minimal download link integration.

---

## 📂 Folder Structure

```text
portfolio-website/
├── public/
│   └── resume.pdf           # ATS-friendly resume file
├── src/
│   ├── assets/              # Static media assets
│   ├── components/          # Reusable UI component modules
│   │   ├── Navbar.jsx       # Floating blurred navigation bar
│   │   ├── Hero.jsx         # Intro with CTA buttons & visual code snippet
│   │   ├── About.jsx        # Professional engineering summary & Quick Facts
│   │   ├── Skills.jsx       # Skill badges categorized by expertise
│   │   ├── Projects.jsx     # Project showcase with category filters & SVG thumbnails
│   │   ├── Education.jsx    # visual dual timeline for education & research internships
│   │   ├── Certifications.jsx # Verified certificates & placeholders
│   │   ├── GitHubActivity.jsx # GitHub metrics and contributions heatmap
│   │   ├── Contact.jsx      # Form with inputs validation and social icons
│   │   └── Footer.jsx       # Scroll-back-to-top button & credit lines
│   ├── App.jsx              # App layout, scroll animations and dark theme toggle hook
│   ├── App.css              # Custom styling design tokens, variables, & keyframe animations
│   ├── index.css            # Base stylesheet resets
│   └── main.jsx             # React entrypoint
├── index.html               # Main template (configured with Outfit and Inter Google Fonts & SEO Tags)
├── package.json             # NPM dependencies (Vite, React, Lucide-React)
├── vite.config.js           # Vite configuration
└── DEPLOYMENT.md            # Detailed instructions for deploying to Vercel/GitHub Pages
```

---

## 🛠️ Local Development

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed.

### Installation
1. Navigate to the project root:
   ```bash
   cd portfolio-website
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```

### Running the Dev Server
Launch the local development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to view the application!

### Production Build
Compile the application to highly optimized, static HTML/CSS/JS assets inside the `dist/` directory:
```bash
npm run build
```
Preview the local production build:
```bash
npm run preview
```

---

## 🚀 Deployment

For a full walkthrough on deploying the website to **Vercel** or **GitHub Pages**, please check the [DEPLOYMENT.md](file:///C:/Users/satya/.gemini/antigravity/scratch/portfolio-website/DEPLOYMENT.md) guide.

---

## ✍️ Customization

All primary branding configurations can be found inside the code files:
- **Change Name/Credentials**: Modify the text inside `src/components/Navbar.jsx`, `src/components/Hero.jsx`, and `src/components/Footer.jsx`.
- **Change Resume**: Replace the file inside `public/resume.pdf` with your own PDF.
- **Projects/Experience**: Edit the data objects inside `src/components/Projects.jsx` and `src/components/Education.jsx` to tailor the items to your career.
- **Color Accent adjustments**: Modify the color variables defined in the `:root` block of `src/App.css`.
