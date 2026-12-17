# Open Nest Digital Solutions

**Where Innovation Finds Its Nest.**

A responsive, single-page company website for Open Nest Digital Solutions, a software engineering, AI, automation, and digital transformation partner based in Kolkata, India.

The site introduces the company, explains its services and product capabilities, showcases illustrative portfolio concepts, and gives prospective clients a way to make an inquiry.

## Project highlights

- Premium, light visual design with a sticky navigation bar, company logo, responsive mobile menu, soft section backgrounds, and clear card layouts.
- Responsive hero with a product dashboard illustration and consultation/work calls to action.
- Sections for services, products, portfolio, company strengths, technologies, delivery process, partnership approach, and contact.
- **12 product cards** covering employee management, billing, payroll, ERP, CRM, inventory, mobile applications, AI assistants, analytics dashboards, business portals, SaaS platforms, and attendance/leave.
- Each product card uses a distinct, optimized WebP photo stored locally in `public/images/products/`; images are lazy-loaded, so the site does not make runtime requests to Unsplash.
- Filterable portfolio with project-detail dialogs and lazy-loaded MP4 or WebM walkthroughs.
- EmailJS contact form with validation, submission/error states, and a direct-email fallback when EmailJS is not configured.
- SEO metadata, Open Graph tags, Organization structured data, `robots.txt`, and `sitemap.xml`.
- Optional Google Analytics and Microsoft Clarity integrations, enabled only when configured.
- No custom backend or database is required.

Portfolio entries are explicitly presented as **illustrative concepts**, not client work. No client testimonials or measured project outcomes are invented.

## Technology

- React 18 and Vite
- Framer Motion for reveal and interaction animations
- Lucide React for icons
- Tailwind CSS is installed and configured; the current visual system is primarily implemented in `src/styles.css`.
- EmailJS for browser-based inquiry submissions
- Static assets and Vite production output for deployment to Vercel

This is a single-page site using anchor navigation. It does not currently use React Router, ShadCN UI, Embla Carousel, React Player, or a backend service.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

From the project directory:

```sh
npm install
npm run dev
```

Vite prints a local development URL, usually `http://localhost:5173`.

Create a `.env.local` file in the project root if you want to configure EmailJS or analytics. Copy the variable names from `.env.example` and fill in the values you have. Vite loads these variables when the development server starts, so restart it after changing the file.

## Environment variables

| Variable | Required? | Purpose |
| --- | --- | --- |
| `VITE_EMAILJS_SERVICE_ID` | For form delivery | EmailJS service identifier |
| `VITE_EMAILJS_TEMPLATE_ID` | For form delivery | EmailJS template identifier |
| `VITE_EMAILJS_PUBLIC_KEY` | For form delivery | EmailJS public browser key |
| `VITE_CONTACT_EMAIL` | Optional | Email address shown for direct contact and form fallback; defaults to `contact.opennestdigital@gmail.com` |
| `VITE_GA_MEASUREMENT_ID` | Optional | Enables Google Analytics when set |
| `VITE_CLARITY_PROJECT_ID` | Optional | Enables Microsoft Clarity when set |

`.env.local` is excluded by `.gitignore`. Do not put private credentials or server-side secrets in `VITE_*` variables: Vite embeds them in browser-accessible code. The EmailJS public key is intended for browser use; configure EmailJS domain restrictions, template validation, and abuse controls before launch.

### Configure the EmailJS template

The form submits these template parameters:

```text
name, company, email, phone, projectType, budget, requirements, message, title, time
```

Set the EmailJS service, template, and public key in `.env.local`. Without all three, the form will not submit and instead displays the configured direct contact email. The form also shows an explicit error if EmailJS rejects a submission.

## Portfolio videos

The project gallery currently contains concept demos. To add a walkthrough:

1. Add the video to `public/videos/` using the matching filename below. MP4 and WebM are supported.
2. In `src/data/site.js`, set that project's `videoAvailable` value to `true`.

| Project | Video filename |
| --- | --- |
| People operations | `people-operations.mp4` |
| Billing platform | `billing-platform.mp4` |
| Analytics dashboard | `analytics-dashboard.mp4` |
| AI assistant | `ai-assistant.mp4` |
| Mobile app | `mobile-app.mp4` |
| Workflow automation | `workflow-automation.mp4` |

Videos are only requested when a visitor opens the project dialog. The modal selects the video MIME type from the file extension; the current clips are optimized H.264 MP4 files, and WebM is also supported. If a clip is missing or cannot play, the dialog displays a helpful fallback. The current walkthroughs use fictional sample data and simulated interactions; the AI reply is scripted and workflow notifications are not sent. Keep project descriptions and impact statements clearly identified as concepts unless verified client work has been approved for publication.

## Product photos

The product gallery uses locally stored Unsplash images in `public/images/products/`. The matching image path is set on each product in `src/data/site.js`; update that value when replacing a photo. Keep image files optimized and use the `.webp` format where possible.

## Project structure

```text
.
├── index.html                    # Page metadata, fonts, and Organization schema
├── public/
│   ├── favicon.svg
│   ├── images/
│   │   └── products/             # Optimized product-card photos
│   ├── open-nest-logo.png        # Company logo and favicon source
│   ├── robots.txt
│   ├── sitemap.xml
│   └── videos/                   # MP4 or WebM portfolio walkthroughs
├── src/
│   ├── App.jsx                   # Page sections, navigation, and portfolio filters
│   ├── components/
│   │   ├── Analytics.jsx         # Optional Google Analytics and Clarity
│   │   ├── ContactForm.jsx       # EmailJS form and fallback states
│   │   ├── SectionHeading.jsx    # Shared section heading layout
│   │   └── VideoModal.jsx        # Accessible portfolio video/detail dialog
│   ├── data/
│   │   └── site.js               # Services, products, projects, and site content
│   ├── main.jsx                  # React entry point
│   └── styles.css                # Theme, layout, responsive rules, and animation styles
├── .env.example                  # Environment variable names and defaults
├── package.json
└── vite.config.js
```

## Build and preview

Create a production build:

```sh
npm run build
```

Preview the built site locally:

```sh
npm run preview
```

The production files are written to `dist/`. There is currently no automated test script in `package.json`; use the production build as the basic compile check.

## Deploy to Vercel

1. Import the repository into Vercel.
2. Use the Vite defaults: build command `npm run build`, output directory `dist`.
3. Add the required EmailJS variables and any optional analytics IDs in Vercel's project environment settings.
4. Deploy, then configure the desired custom domain and SSL in Vercel.
5. Rebuild and redeploy after changing environment variables or domain metadata.

### Before launch

- `opennest.in` is the current canonical domain in `index.html`, `public/sitemap.xml`, and `public/robots.txt`. If using another domain, update the canonical URL, Open Graph URL/image, Organization schema URL/logo, and sitemap/robots references.
- Confirm the contact email in `VITE_CONTACT_EMAIL` and in the Organization schema in `index.html`; the official email, phone/WhatsApp number, and LinkedIn, Facebook, and Instagram profiles are configured there and in the site footer.
- Configure a privacy notice and any required consent before enabling Google Analytics or Microsoft Clarity. Adding the corresponding IDs loads the vendor scripts; a consent-management flow is not included.
- Add approved client testimonials, case studies, and portfolio videos before presenting them as client work or measured outcomes.

## Content and design maintenance

- Update services, products, portfolio projects, technologies, contact project types, and process steps in `src/data/site.js`.
- Update section markup and navigation in `src/App.jsx`.
- Update colors, typography, spacing, responsive behavior, and card styles in `src/styles.css`.
- Update SEO and Organization information in `index.html`, and the crawler files in `public/`.
