# Ebrahem Elmetwaly — Portfolio

Live site: https://ebrahemelmetwaly.github.io/ebrahem-portfolio/
Mirror: https://ebrahem-portfolio.netlify.app/

A personal portfolio website built with **React.js** (Vite) and plain CSS.
Clean, simple code: small components, one data file, no extra libraries.

## Features

- Hero section with photo, role, and social links
- About, Skills, Projects, and Services sections
- Contact form with input validation
- Dark / Light mode (saved in localStorage)
- Fully responsive with a mobile menu

## Run Locally

```bash
npm install
npm run dev
```

Then open the link Vite shows (usually http://localhost:5173).

## Build for Production

```bash
npm run build
```

## Project Structure

```text
src/
  components/   Navbar, Hero, About, Skills, Projects, Services, Contact, Footer
  data/         portfolioData.js — all site content in one file
  App.jsx       Page assembly + theme handling
  index.css     All styles (CSS variables for dark/light)
public/
  profile.jpg   Profile photo
```

## Edit Content

To change any text, project, or skill, edit `src/data/portfolioData.js` only.
