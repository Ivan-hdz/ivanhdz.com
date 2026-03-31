# ivanhdz.com

Professional portfolio website built with Astro + Tailwind CSS.

The site is bilingual (English and Spanish), SEO-optimized, and focused on showcasing:

- Professional experience
- Core technical competencies
- Soft skills
- Trusted brands and collaborations
- Education and credentials

## Tech Stack

- Astro 6
- Tailwind CSS 4
- TypeScript (project typing and i18n model)

## Node Version

This project requires:

- Node.js >= 22.12.0

## Routes

- English: `/`
- Spanish: `/es`

Language switching is path-based (not query-param based).

## Project Structure

```text
/
├── public/
│   ├── brands/                 # Brand and institution logos
│   ├── cedula.pdf              # Professional license PDF (IPN)
│   ├── favicon.ico
│   └── ...
├── src/
│   ├── components/portfolio/
│   │   ├── HeroSection.astro
│   │   ├── TrustedBrandsSection.astro
│   │   ├── SkillsSection.astro
│   │   ├── SoftSkillsSection.astro
│   │   ├── ExperienceSection.astro
│   │   ├── EducationCtaSection.astro
│   │   └── ...
│   ├── i18n/
│   │   ├── index.ts            # Locale/path helpers
│   │   └── translations.ts     # All site content (EN/ES)
│   ├── pages/
│   │   ├── index.astro         # EN route
│   │   └── es.astro            # ES route
│   └── styles/
│       └── global.css
└── package.json
```

## Content Management

Most content is managed in:

- `src/i18n/translations.ts`

This includes:

- SEO metadata (`seo`)
- Hero copy
- Technical skills and descriptions
- Soft skills
- Work experience
- Trusted brands list and logo paths
- Education entries and credential URLs
- CTA and footer texts

## Trusted Brands Logos

The trusted brands section reads logo paths from `translations.ts`.

Place assets under:

- `public/brands/`

Current references include:

- `/brands/liverpool.png`
- `/brands/ceneval.png`
- `/brands/telefonica.png`
- `/brands/ganador.png`
- `/brands/minino.png`
- `/brands/tec.svg`
- `/brands/ipn.png`

If a logo is missing, the UI shows an initials-based placeholder.

## Development Commands

Run from the project root:

```sh
npm install
npm run dev
```

Other commands:

```sh
npm run build
npm run preview
npm run astro -- --help
```

## SEO Notes

Both routes (`/` and `/es`) include:

- Canonical + hreflang tags
- Open Graph tags
- Twitter Card tags
- Locale-aware meta descriptions and keywords

If you want richer social previews, add:

- `public/og-image.png` (recommended 1200x630)

## License

Private portfolio project.
