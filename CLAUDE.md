# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React + Vite portfolio project deployed as a container on a Hostinger VPS. The project uses modern React (v19.1.0) with Vite as the build tool and includes ESLint for code quality.

## Development Commands

- `npm run dev` - Start the homepage development server with hot module replacement
- `npm run dev:case-studies` - Same for the case studies; run beside `npm run dev`
- `npm run build` - Build homepage and case studies for production (outputs to `dist/`)
- `npm run lint` - Run ESLint to check code quality
- `npm run preview` - Preview production build locally, with a password on the case studies
- `npm run test:e2e` - Run the Playwright tests against a production build

## Project Structure

- `src/` - React application source code
  - `App.jsx` - Public homepage
  - `case-studies/` - CONFIDENTIAL pages, images and hidden engagements; never import from here in homepage code
  - `content/profile.js` - Homepage content; everything in it is public
  - `main.jsx` - Application entry point with React root mounting
  - `assets/` - Static assets (images, icons)
  - `App.css` and `index.css` - Styling files
- `case-studies/` - HTML entry point of the case studies build
- `public/` - Static files served directly
- `dist/` - Build output directory (generated)

## Configuration

- **Vite**: `vite.config.js` builds the homepage, `vite.case-studies.config.js` the case studies; shared paths are in `site.config.js`
- **ESLint**: Uses modern flat config with React hooks and React refresh plugins
- **Deployment**: GitHub Actions builds the site's container and runs it on a Hostinger VPS

## Deployment

Any push to `master` deploys through `.github/workflows/deploy.yml`. See `DEPLOYMENT.md` for
the setup, the case study password and how to add a case study.

## Key Technical Details

- Uses ES modules and modern JavaScript features
- React strict mode enabled in development
- Homepage and case studies are separate pages; links between them are full page loads
- ESLint configured to ignore unused variables with uppercase pattern (`^[A-Z_]`)