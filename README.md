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
- Firebase-backed contact form with validation and submission/error states.
- SEO metadata, Open Graph tags, Organization structured data, `robots.txt`, and `sitemap.xml`.
- Consent-gated Google Analytics 4 and Microsoft Clarity integrations.
- Firebase Firestore stores inquiries; a Firebase callable function securely reads GA4 reports for the admin dashboard.

Portfolio entries are explicitly presented as **illustrative concepts**, not client work. No client testimonials or measured project outcomes are invented.

## Technology

- React 18 and Vite
- Framer Motion for reveal and interaction animations
- Lucide React for icons
- Tailwind CSS is installed and configured; the current visual system is primarily implemented in `src/styles.css`.
- Firebase Authentication and Firestore for inquiry management
- Google Analytics 4 for aggregated website analytics
- Firebase Cloud Functions and the Google Analytics Data API for private dashboard reports
- Static Vite output for deployment to Hostinger

This is a single-page site using anchor navigation and Firebase services; it does not currently use React Router, ShadCN UI, Embla Carousel, or React Player.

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

Create a `.env.local` file in the project root and set the values from `.env.example`. Vite loads these variables when the development server starts, so restart it after changing the file.

## Environment variables

| Variable | Required? | Purpose |
| --- | --- | --- |
| `VITE_CONTACT_EMAIL` | Optional | Email address shown for direct contact; defaults to `contact.opennestdigital@gmail.com` |
| `VITE_GA_MEASUREMENT_ID` | Before launch | GA4 web stream measurement ID, such as `G-XXXXXXXXXX` |
| `VITE_CLARITY_PROJECT_ID` | Optional | Microsoft Clarity project ID |

`.env.local` is excluded by `.gitignore`. `VITE_*` values are embedded in browser-accessible code, so never put private credentials or server-side secrets there. Analytics scripts are loaded only after the visitor allows optional analytics in the consent banner.

### Configure Google Analytics 4

1. Create a GA4 property and Web data stream for `https://www.opennestdigitalsolutions.com`.
2. Add the web stream's Measurement ID to `.env.local` as `VITE_GA_MEASUREMENT_ID`. The site sends standard page views and a `generate_lead` event after a contact inquiry is successfully saved; no form details or other personally identifying information are sent to GA4.
3. In GA4 Admin, mark `generate_lead` as a key event so the dashboard can report lead conversion rates.
4. Enable the Google Analytics Data API in the Firebase/Google Cloud project. Add the deployed Firebase Functions runtime service account to the GA4 property with the **Viewer** role.
5. Copy `functions/.env.example` to `functions/.env.seraphis-care-project` and set `GA4_PROPERTY_ID` to the numeric GA4 property ID. The property ID is different from the web stream Measurement ID. Keep the generated environment file private.
6. Deploy the report function from this project with `firebase deploy --only functions:ga4-analytics`. Firebase Cloud Functions requires the Firebase project to have billing enabled. The dashboard calls this authenticated function; no Google credentials are exposed in browser code.

```text
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

GA4 reports are processed by Google and may not include a visit immediately. The dashboard's **Today** and selected-date ranges use the GA4 property's reporting time zone.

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
│   │   ├── Analytics.jsx         # Consent-gated Google Analytics and Clarity
│   │   ├── ContactForm.jsx       # Firebase inquiry form and GA4 lead event
│   │   ├── SectionHeading.jsx    # Shared section heading layout
│   │   └── VideoModal.jsx        # Accessible portfolio video/detail dialog
│   ├── analytics.js              # Consent state and GA4 event helper
│   ├── firebase.js               # Firestore inquiry submission
│   ├── data/
│   │   └── site.js               # Services, products, projects, and site content
│   ├── main.jsx                  # React entry point
│   └── styles.css                # Theme, layout, responsive rules, and animation styles
├── functions/
│   ├── index.js                  # Authenticated GA4 Data API reports
│   ├── package.json
│   └── .env.example              # GA4 property ID variable
├── firebase.json                 # Firebase Functions deployment config
├── .firebaserc                   # Firebase project alias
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

## Deploy to Hostinger

1. Set the production values in `.env.local` before building. Static hosting does not read Vite environment variables at runtime.
2. Run `npm run build`.
3. Upload the **contents** of `dist/` (including `.htaccess`) to Hostinger's `public_html` directory, not the `dist` directory itself.
4. Point `www.opennestdigitalsolutions.com` to Hostinger, enable SSL, and keep the included `.htaccess` redirect so HTTP and the non-`www` domain resolve to the HTTPS `www` canonical URL.
5. Rebuild and re-upload after changing environment values or site metadata.

Deploy the GA4 reporting function separately from the static website. Configure `functions/.env.seraphis-care-project`, enable the Google Analytics Data API, grant the function's runtime service account Viewer access to the GA4 property, then run `firebase deploy --only functions:ga4-analytics` from the project root. This uses an isolated Firebase Functions codebase and requires Firebase CLI access and a billing-enabled Firebase project.

### Before launch

- The canonical domain is `https://www.opennestdigitalsolutions.com/` in `index.html`, `public/sitemap.xml`, and `public/robots.txt`.
- Confirm the contact email in `VITE_CONTACT_EMAIL` and in the Organization schema in `index.html`; the official email, phone/WhatsApp number, and LinkedIn, Facebook, and Instagram profiles are configured there and in the site footer.
- Publish a privacy notice describing analytics and contact-form processing. The consent banner provides an opt-in for optional analytics but is not legal advice or a substitute for reviewing applicable privacy requirements.
- Add approved client testimonials, case studies, and portfolio videos before presenting them as client work or measured outcomes.

## Content and design maintenance

- Update services, products, portfolio projects, technologies, contact project types, and process steps in `src/data/site.js`.
- Update section markup and navigation in `src/App.jsx`.
- Update colors, typography, spacing, responsive behavior, and card styles in `src/styles.css`.
- Update SEO and Organization information in `index.html`, and the crawler files in `public/`.
