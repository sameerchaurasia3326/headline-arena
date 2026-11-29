# Headline Arena

A clean A/B/C landing-page experiment for **StudyFlow** (an AI study planner), built for **Toggle Wars: The Flagsmith Experimentation Hackathon**. A single multivariate Flagsmith feature flag (`hero_headline`) controls which headline each visitor sees, while Flagsmith Experimentation tracks `cta_click` conversions to compute win probabilities.

---

## Hypothesis & Why It Matters

> **Hypothesis:** A benefit-led headline (*"Study 2x faster with less stress"*) will increase waitlist button clicks by at least 15% compared with the plain feature-led control headline (*"Plan your studies with AI"*).

Everything else on the page—sub-headline, feature cards, buttons, and footer—stays identical across all variants so any difference in conversion rate can be attributed cleanly to the headline.

---

## How the Experiment Works

- **Flag:** `hero_headline` (multivariate)
  - `control` (~33%): `"Plan your studies with AI"`
  - `benefit` (~33%): `"Study 2x faster with less stress"`
  - `urgency` (~33%): `"Stop wasting time. Start your plan today"`
- **Primary Metric:** `cta_click` (Occurrence — whether a visitor clicked either "Join the waitlist" button at least once, Higher is better)
- **Guardrail Metric (optional):** `bounced` (Occurrence — visitor leaves within 5 seconds without clicking, Lower is better)
- **Traffic Split:** 100% of visitors, split ~33 / 33 / 33

---

## Architecture

```text
Visitor browser --(Environment ID + identity)--> Flagsmith
Flagsmith ------(hero_headline value)---------> Visitor browser
Visitor browser --(cta_click event)-----------> Flagsmith Experimentation
```

1. On load, `src/flagsmithClient.js` assigns a persistent `visitor_id` in `localStorage`, initializes `@flagsmith/flagsmith` with `enableEvents: true`, and calls `flagsmith.getExperimentFlag("hero_headline")` (which evaluates the flag and records a `$flag_exposure` event).
2. Clicking either **"Join the waitlist"** button calls `flagsmith.trackEvent("cta_click")` and `flagsmith.flushEvents()`.
3. Leaving in under 5 seconds without clicking triggers `flagsmith.trackEvent("bounced")`.

---

## Setup & Run Instructions

### 1. Local development

```bash
npm install
cp .env.example .env
```

> **Note on the SDK package:** The brief's setup command says `npm install flagsmith`, but that package is officially deprecated and [redirects to `@flagsmith/flagsmith`](https://www.npmjs.com/package/flagsmith). This project uses `@flagsmith/flagsmith` directly (already in `package.json`), which is the only package that supports the Experimentation `enableEvents` / `trackEvent` API.

Set `VITE_FLAGSMITH_ENV_ID` in `.env` to your **client-side Environment ID** from Flagsmith (never commit `.env` or use an Admin/Organisation API key in browser code).

```bash
npm run dev
```

To show the debug variant badge locally (`Variant: control | benefit | urgency`), append `?debug=1` to the URL or set `VITE_SHOW_DEBUG_BADGE=true` in `.env`.

### 2. Flagsmith Dashboard Setup

1. **Managed Warehouse:** In Flagsmith Cloud, go to **Environment Settings → Warehouse / Experimentation** and enable the **Managed Flagsmith Warehouse** (no external database required).
2. **Flag:** Create a multivariate flag named `hero_headline` with the three values above (~33/33/33 split) and enable it in your environment.
3. **Metric:** Create a metric with event name `cta_click`, aggregation **Occurrence**, direction **Higher is better**. (Optionally add `bounced` with **Lower is better**.)
4. **Experiment:** Create an experiment on `hero_headline`, attach `cta_click`, allocate 100% traffic, and start it.

### 3. Push to GitHub

```bash
git init
git add .
git commit -m "feat: initial Headline Arena A/B/C experiment"
# Create a public repo on github.com, then:
git remote add origin https://github.com/<your-username>/headline-arena.git
git branch -M main
git push -u origin main
```

### 4. Deploy (Vercel or Netlify)

1. Import the GitHub repo in Vercel or Netlify.
3. Add `VITE_FLAGSMITH_ENV_ID` in the host's environment variables and **redeploy**.
4. Open the live URL in multiple incognito windows to verify different headlines appear and Flagsmith requests succeed in DevTools Network.

---

## Results

> TODO: Add a screenshot of the Flagsmith Experimentation win probability dashboard after collecting sufficient traffic (at least ~50 visitors and 5 conversions).

- **Traffic labelling:** Clearly label real vs. simulated traffic here and in `src/resultsData.js` (also visible at `/results`).
- **Visitors & conversions:** TODO (update after experiment run).

---

## Winner & Rollout

> TODO: Once Flagsmith reports a winner with sufficient data, roll out the winning variation via the `hero_headline` flag and document the rollout here.

---

## Learnings, Limitations & Next Steps

- **What was learned:** TODO (summarize after experiment completes).
- **Limitations:** Single-headline test on a small sample; waitlist confirmation is client-side only (no personal data stored).
- **What to test next:** Sub-headline framing or CTA button copy.

---

## Links

- **Live site:** TODO
- **Results page:** `/results` (or `/?page=results`)
- **Demo video:** TODO
