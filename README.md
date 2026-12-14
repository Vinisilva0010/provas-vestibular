# Provas para entrar na faculdade

A website about the main entrance exams for Brazilian universities: Enem, Fuvest,
Unicamp, Unesp, UERJ, ITA, IME, UFRGS and UFPR. For each exam it shows the dates,
how the exam works, what eliminates a candidate and the official documents, always
with the link to the official source and the day it was checked. Nine exams also
get a week-by-week study plan.

The interface is in Brazilian Portuguese. Code, comments and this file are in English.

## Pages

| Path | What it does |
|---|---|
| `/` | Next dates of every exam, the nine exams with a study plan |
| `/provas` | Exam list with search, state filter and study-plan filter |
| `/provas/<slug>` | One exam: overview, calendar, structure and official documents; `.ics` download |
| `/provas/<slug>/plano` | Study plan built from the weeks left and the hours per week |
| `/calendario` | Every date of every exam, filtered by exam |
| `/comparar` | Up to three exams side by side: fee, vacancies, phases, exam days, result |
| `/calculadora` | From the number of correct answers, applies the elimination rules of the notice (Fuvest, ITA, IME, UERJ, Unesp, UFRGS) |
| `/fontes` | Every official source used, by exam, with the day it was checked |
| `/api/provas`, `/api/provas/<slug>` | Public read-only JSON API |
| `/llms.txt`, `/llms-full.txt` | Markdown map of the site for AI tools that read it; the full one carries every exam's answers. Sent with `X-Robots-Tag: noindex`; Google Search does not use it |

## Search engines and AI assistants

- Every page has its own title, description, canonical address and share image
  (`opengraph-image`, drawn from the data with Lexend bundled in `src/assets/fonts`).
- Exam pages carry structured data (`BreadcrumbList`, `FAQPage` and one `Event` per
  exam day) and a visible "Perguntas frequentes" section with the same answers. Every
  answer comes from the official data; nothing is written by hand. Google stopped
  showing FAQ rich results in 2026, so the visible section is what counts there; the
  `FAQPage` markup stays for other search engines and tools that read it.
- `sitemap.xml` lists every exam and study plan, with the day each exam was last
  checked. `robots.txt` allows every crawler, AI crawlers included.
- Search Console and Bing Webmaster Tools are verified through the optional variables
  below; set them in Vercel and redeploy.

## How the data flows

```
data/*.json ──► tools/pvb-data (Rust) ──► Technoworks REST database ──► site (Next.js)
               validate, sign (Ed25519),     one signed bundle per          checks every signature
               upload bundles + index        exam, plus a signed index      with config/data-public-key.txt
```

- `data/` holds four kinds of documents: `exams`, `editions`, `events` and
  `structures`. Every document names its source (`sourceName`, `sourceUrl`,
  `checkedAt`). Source links must be https and on a domain listed in
  `config/official-domains.json`.
- The same rules are written twice, in Zod (`src/lib/data/schemas.ts`) and in Rust
  (`tools/pvb-data/src/model.rs`), and `test-vectors/` keeps both sides in agreement.
- The Technoworks database has no per-document access control, so the site trusts
  nothing it has not verified: a bundle with a wrong signature is refused.
- An event without an official date has `status: "not-announced"` and no date. A date
  the institution announced but that could not be read from the official document is
  `announced`. The site never guesses a date.

## Running it

Requirements: Node 20.9 or newer, npm, and Rust (stable) for the data tool.

```bash
npm ci
npm run dev:preview      # every exam of data/, signed locally with the public test key
```

`dev:preview` builds `data-build/preview-dataset.json` from the data folder and starts
the site with `PVB_DATA_SOURCE=preview`. The preview and the test fixture
(`PVB_DATA_SOURCE=fixture`) are signed with a public test key, so the site refuses both
on the production deployment.

To read the published data instead, set in `.env.local`:

| Variable | Used by | Meaning |
|---|---|---|
| `PVB_TECHNOWORKS_RA` | site and data tool | Technoworks account (RA) |
| `PVB_INDEX_REF` | site and data tool | Reference of the signed index |
| `PVB_SIGNING_KEY` | data tool only | Private signing key; never on the server or in git |
| `NEXT_PUBLIC_SITE_URL` | site | Public address, for the sitemap and links |
| `PVB_GOOGLE_SITE_VERIFICATION` | site, optional | Code of the Google Search Console HTML tag |
| `PVB_BING_SITE_VERIFICATION` | site, optional | Code of the Bing Webmaster Tools `msvalidate.01` tag |

## Changing the data

1. Edit or add JSON files in `data/` from the official notice.
2. `npm run data:validate` checks every document.
3. `npm run dev:preview` to look at the result.
4. `npm run data -- push` signs and uploads everything and updates the index. Pages
   pick up the new data within a day (they are cached for one day).

To add an exam with a study plan, also add its plan to `src/content/study-plans.ts`
and its card to `src/lib/featured-exams.ts`.

## Checks

```bash
npm run check        # lint, typecheck, unit tests with coverage, data tests, data validation
npm run test:e2e     # browser tests on desktop and phone sizes, with the signed test fixture
```

CI runs the same steps on every push and pull request.

## Project layout

```
config/          public key and the list of official domains
data/            exam data, one file per document type and exam
docs/            project documentation (Portuguese, for the university course)
e2e/             Playwright tests
public/          images, including the Professor character
src/app/         pages and the JSON API
src/components/  interface components
src/content/     study plans (editorial text, not official data)
src/lib/         data loading, checks, dates, calendar, plan and comparison logic
test-vectors/    shared signing and validation cases for TypeScript and Rust
tools/pvb-data/  Rust tool that validates, signs and uploads the data
```
