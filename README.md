# Open Nest Digital Solutions

**Where Innovation Finds Its Nest.**

A responsive, single-page company website for Open Nest Digital Solutions, a software engineering, AI, automation, and digital transformation partner based in Kolkata, India.

The site introduces the company, explains its services and product capabilities, showcases six interactive website demos, and gives prospective clients a way to make an inquiry.

## Project highlights

- Premium, light visual design with a sticky navigation bar, company logo, responsive mobile menu, soft section backgrounds, and clear card layouts.
- Responsive hero with a product dashboard illustration and consultation/work calls to action.
- Sections for services, products, portfolio, company strengths, technologies, delivery process, partnership approach, and contact.
- **12 product cards** covering employee management, billing, payroll, ERP, CRM, inventory, mobile applications, AI assistants, analytics dashboards, business portals, SaaS platforms, and attendance/leave.
- Each product card uses a distinct, optimized WebP photo stored locally in `public/images/products/`; images are lazy-loaded, so the site does not make runtime requests to Unsplash.
- Filterable portfolio with six interactive project demos and a responsive live-preview dialog.
- Firebase-backed inquiry form with validation and submission/error states; accepted inquiries are saved to Firestore, not emailed automatically.
- SEO metadata, Open Graph tags, Organization structured data, `robots.txt`, and `sitemap.xml`.
- Consent-gated Google Analytics 4 and optional Microsoft Clarity integration (Clarity is not currently enabled).
- A Firebase callable function securely reads GA4 reports for the admin dashboard.

Portfolio entries are **interactive sample demos**, not client case studies. Any reviews, transactions, bookings, or outcomes shown inside the demo websites are illustrative sample content.

## Technology

- React 18 and Vite
- Framer Motion for reveal and interaction animations
- Lucide React for icons
- Tailwind CSS is installed and configured; the current visual system is primarily implemented in `src/styles.css`.
- Firebase Authentication for the protected analytics dashboard and Firestore for contact inquiries
- Google Analytics 4 for aggregated website analytics
- Firebase Cloud Functions and the Google Analytics Data API for private dashboard reports
- Static Vite output for deployment to Hostinger

This is a single-page site using anchor navigation and Firebase services; it does not currently use React Router, ShadCN UI, Embla Carousel, or React Player.

## Requirements

- Node.js 22.12 or newer
- npm

## Run locally

From the project directory:

```sh
npm install
npm run dev
```

Vite prints a local development URL, usually `http://localhost:5173`.

Create `.env.local` from the tracked example, then adjust public settings if needed. In PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Vite loads these variables when the development server starts, so restart it after changing the file.

## Environment variables

| Variable | Required? | Purpose |
| --- | --- | --- |
| `VITE_CONTACT_EMAIL` | Optional | Email address shown for direct contact; defaults to `contact@opennestdigitalsolutions.com` |
| `VITE_GA_MEASUREMENT_ID` | Set for GA4 tracking | `G-RT1DWDEL8S`; analytics loads only after visitor consent |
| `VITE_CLARITY_PROJECT_ID` | Optional | Microsoft Clarity project ID |

`.env.local` is excluded by `.gitignore`. `VITE_*` values are embedded in browser-accessible code, so never put private credentials or server-side secrets there. Analytics scripts are loaded only after the visitor allows optional analytics in the consent banner. If both analytics IDs are blank, analytics and the consent banner are disabled.

### Configure Google Analytics 4

1. The currently configured website GA4 Web stream Measurement ID is `G-RT1DWDEL8S`, configured in `.env.local` and `.env.example`. Confirm it belongs to property `545549797`; the website stream ID shown for that property is `15485894041`, which is not the Measurement ID. The stream URL should match the canonical `https://www.opennestdigitalsolutions.com/` domain.
2. Ensure the production build uses the Measurement ID for the website stream in property `545549797`. The site sends standard page views and a `generate_lead` event after a contact inquiry is successfully saved; no form details or other personally identifying information are sent to GA4.
3. In GA4 Admin, mark `generate_lead` as a key event so the dashboard can report lead conversion rates.
4. Enable the Google Analytics Data API in the Firebase/Google Cloud project and grant GA4 Viewer access on property `545549797` to the deployed Firebase Functions runtime service account, `243675704470-compute@developer.gserviceaccount.com`. GA4 API requests run as this service account, not as the human account used to sign in to Firebase. The dashboard's Firebase Auth sign-in is restricted to the admin email configured in both the dashboard and `functions/index.js`.
5. Copy `functions/.env.example` to `functions/.env.seraphis-care-project`; it is configured with GA4 property ID `545549797`. This property ID is different from the website stream ID (`15485894041`) and its Measurement ID (`G-...`). Keep the generated environment file private.
6. Deploy the report function from this project with `firebase deploy --only functions:ga4-analytics`. Firebase Cloud Functions requires the Firebase project to have billing enabled. The dashboard calls this authenticated function; no Google credentials are exposed in browser code.

```text
VITE_GA_MEASUREMENT_ID=G-RT1DWDEL8S
```

GA4 reports are processed by Google and may not include a visit immediately. The dashboard's **Today** and selected-date ranges use the GA4 property's reporting time zone.

The admin dashboard reads reports through the authenticated Firebase function; do not install the public-site Measurement ID in the admin app, which would mix admin activity into public-site analytics.

## Portfolio demos

The portfolio bundles six interactive websites as static files in `public/demos/`: MediNest Services, Nestpulse Fitness, Mountain View Homestay, Rumi's Kitchen, Streetwear Fashion Clothing, and Jimmy's Salon & Spa. The demos run from the Open Nest domain in an iframe and do not depend on localhost ports or another server. Their business data, bookings, orders, and payments are illustrative only. Demo HTML responses include `X-Robots-Tag: noindex, follow` and are intentionally excluded from the sitemap so search listings focus on the Open Nest business site.

The current production output is about 74 MB with all demo assets included; check hosting upload and storage limits after rebuilding.

To refresh a bundled demo, build its source with the matching Vite base path, then copy the contents of its `dist/` folder into the corresponding `public/demos/` folder:

| Project | Source folder | Vite base path | Destination |
| --- | --- | --- | --- |
| MediNest Services | `C:\Sahil\MyProject\DemoPortfolioSites\DoctorAppointmentOnline` | `/demos/medinest/` | `public/demos/medinest/` |
| Nestpulse Fitness | `C:\Sahil\MyProject\DemoPortfolioSites\FitnessManagement` | `/demos/fitness-management/` | `public/demos/fitness-management/` |
| Mountain View Homestay | `C:\Sahil\MyProject\DemoPortfolioSites\HomestayWebsite` | `/demos/homestay-website/` | `public/demos/homestay-website/` |
| Rumi's Kitchen | `C:\Sahil\MyProject\DemoPortfolioSites\OnlineFoodDelivery` | `/demos/online-food-delivery/` | `public/demos/online-food-delivery/` |
| Streetwear Fashion Clothing | `C:\Sahil\MyProject\DemoPortfolioSites\OnlineClothing` | `/demos/online-clothing/` | `public/demos/online-clothing/` |
| Jimmy's Salon & Spa | `C:\Sahil\MyProject\DemoPortfolioSites\Spa&SalonWeb` | `/demos/spa-salon/` | `public/demos/spa-salon/` |

For example, from a project's source folder run `npm run build -- --base=/demos/online-food-delivery/`. Each demo selects hash-based routing and base-aware local assets when built under a subpath, while retaining normal browser routing during standalone development. The main site's `npm run build` copies the bundled demos into `dist/` for deployment.

## Product photos

The product gallery uses locally stored Unsplash images in `public/images/products/`. The matching image path is set on each product in `src/data/site.js`; update that value when replacing a photo. Keep image files optimized and use the `.webp` format where possible.

## Project structure

```text
.
├── index.html                    # Page metadata, fonts, and Organization schema
├── public/
│   ├── favicon.svg
│   ├── demos/
│   │   ├── medinest/             # Bundled, interactive MediNest demo
│   │   ├── fitness-management/   # Bundled, interactive Nestpulse Fitness demo
│   │   ├── homestay-website/     # Bundled, interactive homestay demo
│   │   ├── online-food-delivery/ # Bundled, interactive restaurant ordering demo
│   │   ├── online-clothing/      # Bundled, interactive fashion storefront demo
│   │   └── spa-salon/            # Bundled, interactive salon and spa demo
│   ├── images/
│   │   └── products/             # Optimized product-card photos
│   ├── open-nest-logo.png        # Company logo and favicon source
│   ├── privacy-policy/
│   │   └── index.html            # Standalone, responsive privacy policy
│   ├── robots.txt
│   ├── sitemap.xml
│   └── videos/                   # Optional MP4 or WebM portfolio walkthroughs
├── src/
│   ├── App.jsx                   # Page sections, navigation, and portfolio filters
│   ├── components/
│   │   ├── Analytics.jsx         # Consent-gated Google Analytics and Clarity
│   │   ├── ContactForm.jsx       # Firebase inquiry form and GA4 lead event
│   │   ├── SectionHeading.jsx    # Shared section heading layout
│   │   └── VideoModal.jsx        # Accessible live-demo preview dialog
│   ├── analytics.js              # Consent state and GA4 event helper
│   ├── firebase.js               # Firestore inquiry submission
│   ├── data/
│   │   └── site.js               # Services, products, projects, and site content
│   ├── main.jsx                  # React entry point
│   └── styles.css                # Theme, layout, responsive rules, and animation styles
├── scripts/
│   └── prerender.mjs             # Build-time server render of the homepage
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

The production files are written to `dist/`; the build also prerenders the homepage so its main content is present in the initial HTML for crawlers and social previews. There is currently no automated test script in `package.json`; use the production build as the basic compile check.

## GitHub and redeployment

The GitHub repository should contain source code, lock files, `public/demos/`, and the `.env.example` templates. Do not upload `.env.local`, `functions/.env.seraphis-care-project`, `node_modules/`, or generated `dist/` folders. The environment files are ignored; the tracked examples contain the public GA4 IDs needed to recreate the build configuration.

After cloning or pulling the repository, rebuild the public site from its root:

```powershell
npm ci
if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }
npm run build
```

For CI builds, provide `VITE_CONTACT_EMAIL` and `VITE_GA_MEASUREMENT_ID` as build environment variables; Vite embeds them into the generated client bundle. The example file is not loaded automatically.

Deploy or refresh the GA4 reporting function separately:

```powershell
npm ci --prefix functions
if (!(Test-Path functions\.env.seraphis-care-project)) {
  Copy-Item functions\.env.example functions\.env.seraphis-care-project
}
firebase deploy --only functions:ga4-analytics --project seraphis-care-project
```

The private Functions environment file is recreated from the tracked example and must not be committed.

## Deploy to Hostinger

1. Make sure `.env.local` contains the production public values before building. `VITE_CONTACT_EMAIL` defaults to `contact@opennestdigitalsolutions.com`; GA4 tracking uses `G-RT1DWDEL8S` and loads only after visitor consent. Static hosting does not read Vite environment variables at runtime.
2. Run `npm run build`.
3. Upload the **contents** of `dist/` (including `.htaccess`) to Hostinger's `public_html` directory, not the `dist` directory itself.
4. Point `www.opennestdigitalsolutions.com` to Hostinger, enable SSL, and keep the included `.htaccess` redirect so HTTP and the non-`www` domain resolve to the HTTPS `www` canonical URL.
5. Rebuild and re-upload after changing environment values or site metadata.

Deploy the GA4 reporting function separately from the static website. Configure `functions/.env.seraphis-care-project`, enable the Google Analytics Data API, grant the function's runtime service account Viewer access to the GA4 property, then run `firebase deploy --only functions:ga4-analytics` from the project root. This uses an isolated Firebase Functions codebase and requires Firebase CLI access and a billing-enabled Firebase project.

### Before launch

- The canonical domain is `https://www.opennestdigitalsolutions.com/` in `index.html`, `public/sitemap.xml`, and `public/robots.txt`.
- Confirm `contact@opennestdigitalsolutions.com` is active and receiving mail, and check any `VITE_CONTACT_EMAIL` override plus the Organization schema in `index.html`. The contact form saves inquiry documents to the `opennestweb` Firestore database and does not send email notifications; verify the database and its write rules, then test a submission and confirm how inquiries will be monitored.
- Set GA4 and/or Clarity IDs before building if you want those optional analytics integrations enabled.
- The responsive Privacy Policy is published at `/privacy-policy/`, linked from the footer and inquiry form, and included in the sitemap. Keep it aligned with deployed data practices and review applicable legal requirements with qualified counsel.
- Keep demo content clearly identified as illustrative; publish client testimonials, case studies, or measured outcomes only when verified and approved.

## Content and design maintenance

- Update services, products, portfolio projects, technologies, contact project types, and process steps in `src/data/site.js`.
- Update section markup and navigation in `src/App.jsx`.
- Update colors, typography, spacing, responsive behavior, and card styles in `src/styles.css`.
- Update SEO and Organization information in `index.html`, and the crawler files in `public/`.
