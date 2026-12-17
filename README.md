# HealthHub — Hospital Services Portal

A responsive educational hospital-service website that brings doctor discovery, appointment previews, hospital ward booking, enquiries, health packages and account-page interfaces into one place.

HealthHub began as a **CSE 380 — Internet Programming** coursework project in the Department of Electronics and Telecommunication Engineering, Chittagong University of Engineering and Technology (CUET), Bangladesh. This repository consolidates the original project’s integrated pages and assets into a maintainable portfolio-friendly version.

> **Academic demonstration only.** The website does not provide medical services, check real availability, reserve beds or appointments, authenticate users, send messages, or store patient information. Use fictional data only.

## Features

| Module | Implementation |
| --- | --- |
| Home and services | Service categories, quick navigation and searchable service links |
| Doctor directory | Fictional profiles, live text search and specialty filtering |
| Doctor appointment | Specialty-dependent doctor selection, directory-to-form prefilling, date validation and demo feedback |
| ICU / CCU booking | Hospital, ward type and preferred-date selection with a demo confirmation |
| Health packages | Five sample packages, test lists, sample BDT prices and date selection |
| Enquiry | Client-side validated demo enquiry form |
| Login and signup | Account interface previews; no real authentication |
| Optional PHP/MySQL example | Standalone registration endpoint, prepared SQL statements and hashed passwords |

## Technology stack

- **HTML5** — semantic, multi-page markup
- **CSS3** — responsive Grid/Flexbox layout, reusable components, custom styling
- **Vanilla JavaScript** — search, filtering, dependent dropdowns and form validation
- **PHP 8+ / MySQL** — optional local registration example, independent of the static demo

No front-end framework, package installation, build step, API key, or database is required to view the site.

## Quick start

1. Download or clone the repository.
2. Enter the folder containing `index.html`.
3. Start a local static server:

```bash
python -m http.server 8000
```

4. Open [http://localhost:8000](http://localhost:8000) in a browser.

You can also open `index.html` directly for a basic preview. Use the local HTTP server for the closest match to deployment.

## User journey

```mermaid
flowchart TD
    A[HealthHub home] --> B[Find a doctor]
    B --> C[Filter by specialty or name]
    C --> D[Preview appointment request]
    A --> E[Preview hospital ward booking]
    A --> F[Browse health packages]
    F --> G[Preview package booking]
    A --> H[Enquiry preview]
    A --> I[Login or signup preview]
```

## Project structure

```text
healthhub/
├── index.html
├── finddoctor.html
├── doctorbooking.html
├── icubooking.html
├── package.html
├── inquary.html
├── aboutus.html
├── login.html
├── signup.html
├── assets/
│   ├── css/style.css
│   ├── js/app.js
│   └── images/
├── backend/
│   ├── README.md
│   ├── register.php
│   └── schema.sql
├── tests/
│   ├── check_source.py
│   └── smoke-test.cjs
├── .gitignore
├── .nojekyll
└── README.md
```

## Demo implementation

Browser-only forms use native input validation and display a clearly labeled preview result without sending or retaining submitted data. The doctor directory and booking dropdown share one sample data collection. The shared network-free stylesheet adapts the layout to desktop and mobile screen widths.

The original PHP sign-up code was reworked as a separate local development example. See [backend setup](backend/README.md). It is not connected to the static frontend and is not a complete authentication system.

## Deploy on GitHub Pages

1. Create a GitHub repository or open the repository you intend to update.
2. Upload the **contents of this project folder** (not the ZIP itself) or commit them using Git.
3. In the repository, choose **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select the `main` branch and the `/ (root)` folder; save.
6. Wait for GitHub to display the published URL.

For a new repository owned by `SachinBiswas7`, a possible URL is `https://sachinbiswas7.github.io/healthhub/` if the repository is named `healthhub`. This is an example, not a verified live site.

The PHP/MySQL example requires a separate PHP-capable server; GitHub Pages runs the static frontend only. Official guide: [Configuring GitHub Pages publishing](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Validation and screenshots

Run the dependency-free static checks:

```bash
python tests/check_source.py
node --check assets/js/app.js
```

A Playwright browser smoke test is also included. In a development checkout, install Playwright and Chromium, start the static server as above, then execute:

```bash
npm install --no-save playwright
npx playwright install chromium
node tests/smoke-test.cjs
```

For screenshots, create `docs/screenshots/` and run with `SCREENSHOTS=1`. The script is configured to capture the homepage, doctor directory, appointment form, package overview and mobile homepage. Static validation was completed for this version; browser and PHP/MySQL end-to-end verification remain to be performed in a compatible development environment.

## Future improvements

- Implement a backend appointment service with authentication and server-side validation.
- Add verified doctor profiles and real availability only in an authorized setting.
- Implement accessibility testing and full automated browser coverage.
- Develop an administrator interface for authorized management of resources.
- Replace or obtain permission for any third-party illustrations before publishing.

## Credits and asset rights

Original coursework materials and the referenced illustrations were provided in the source project archive. The original project report was not included in this code repository to avoid publishing unnecessary academic documentation or personal information.

The included image assets retain their existing ownership. Their licenses were not supplied or independently verified. Review image permissions and attribution before making the repository public. No blanket open-source license has been applied without the owner’s approval.

