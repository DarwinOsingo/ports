# Darwin's ML Engineering Portfolio

A clean, minimalist portfolio website showcasing ML engineering work, projects, and technical capabilities. Built with React, TypeScript, Tailwind CSS, and Vite.

## Features

- **Dark mode by default** with optional light mode toggle
- **Minimalist design** focused on clarity and technical credibility
- **Fully responsive** across mobile, tablet, and desktop devices
- **Smooth scrolling** between sections for seamless navigation
- **Fast loading** with optimized assets and Vite bundling
- **Production-ready** with TypeScript, proper structure, and accessibility

## Project Sections

1. **Landing/Hero** - Clean introduction with directional statement
2. **Projects** - Two featured projects (NIRU, Executive AI Debate Roundtable) with problem/approach/results
3. **Tech Stack** - Contextual description of technical capabilities
4. **About** - Forward-looking trajectory and areas of interest
5. **Contact** - Direct links to email, GitHub, LinkedIn, and resume

## Setup & Development

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Starts the Vite development server on `http://localhost:3000` with hot module reloading.

### Build for Production

```bash
npm run build
```

Generates optimized production build in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

Runs the production build locally for testing before deployment.

## Tech Stack

- **React 18** - UI component library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS 3** - Utility-first styling
- **Vite 5** - Next-generation frontend build tool
- **PostCSS** - CSS transformations
- **Autoprefixer** - Vendor prefixing

## Customization

### Colors

Update the color palette in `tailwind.config.js`. The site uses a clean dark/light system centered on neutral grays with minimal accent colors.

### Content

- **Landing:** Edit `src/sections/LandingSection.tsx`
- **Projects:** Update project details in `src/sections/ProjectsSection.tsx`
- **Tech Stack:** Modify `src/sections/StackSection.tsx`
- **About:** Update `src/sections/AboutSection.tsx`
- **Contact:** Edit `src/sections/ContactSection.tsx` and add contact details

### Resume

Place your resume PDF as `public/resume.pdf` for download link to work.

### Contact Information

Update email, GitHub, and LinkedIn links in:
- `src/sections/ContactSection.tsx`
- `src/components/Footer.tsx`

## Deployment

### Vercel (Recommended)

1. Push repository to GitHub
2. Import project in [Vercel Dashboard](https://vercel.com)
3. Auto-detected Vite configuration—no setup needed
4. Deploy with one click

### Netlify

1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`

### GitHub Pages

1. Update `vite.config.ts` with your repo name
2. Run `npm run build`
3. Deploy `dist/` folder to gh-pages branch

## File Structure

```
src/
├── components/        # Reusable UI components
│   ├── Header.tsx    # Navigation and theme toggle
│   ├── Footer.tsx    # Footer with links
│   └── ProjectCard.tsx # Project display component
├── sections/         # Page sections
│   ├── LandingSection.tsx
│   ├── ProjectsSection.tsx
│   ├── StackSection.tsx
│   ├── AboutSection.tsx
│   └── ContactSection.tsx
├── context/          # React context
│   └── ThemeContext.tsx # Dark/light mode management
├── App.tsx          # Main app component
├── main.tsx         # Entry point
└── index.css        # Global styles
```

## Design Principles

- **Signal competence:** Every element demonstrates capability
- **Minimize decoration:** No unnecessary gradients, animations, or visual noise
- **Prioritize clarity:** Clean typography and readable hierarchy
- **Respect readers:** Serious design for technical audience
- **Purpose-driven motion:** Animations only when they clarify structure

## License

MIT
