# Vishaal S Portfolio

Premium personal portfolio built with Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Features

- Dark-first premium visual system
- Animated hero, sections, and project cards
- Responsive navigation with active section tracking
- Scroll progress, mouse glow, and loading screen
- SEO metadata, sitemap, robots.txt, and 404 page
- Contact form powered by EmailJS

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` from `.env.example` and add your EmailJS values.

3. Run locally:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
```

## Environment

Required for the contact form:

- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
- `NEXT_PUBLIC_CONTACT_TO_NAME`

## Deployment

This project is optimized for Vercel. Push the repository and deploy as a standard Next.js app.
