# Nitish Rana — Portfolio

React + Vite + Tailwind CSS portfolio, built for `nrana.in`.

## Run it locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Before you deploy — fill in your real links

Open `src/data/portfolioData.js` and replace:
- `github` and `linkedin` URLs (currently placeholders)
- anything else you want to tweak — all page content lives in this one file

Your resume PDF is already in `public/Nitish_Resume.pdf` (from your upload) and wired to the "Resume ↓" button.

## Contact form — sending real emails (EmailJS)

The form works out of the box with a **mailto fallback** (opens the visitor's email client). To make it send real emails silently instead:

1. Create a free account at [emailjs.com](https://www.emailjs.com)
2. Add an Email Service (e.g. connect your Gmail) → copy the **Service ID**
3. Create an Email Template with variables `from_name`, `from_email`, `message` → copy the **Template ID**
4. Go to Account → General → copy your **Public Key**
5. Copy `.env.example` to `.env` and fill in the three values:
   ```
   VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
   ```
6. Restart `npm run dev`. Free tier covers 200 emails/month — plenty for a portfolio.

## Build for production

```bash
npm run build
```

This outputs static files to `dist/` — that's what you deploy.

## Deploying to nrana.in

Easiest path: **Vercel** or **Netlify**, both free for this.

**Vercel:**
1. Push this project to a GitHub repo
2. Go to vercel.com → New Project → import the repo (it auto-detects Vite)
3. Add your three `VITE_EMAILJS_*` variables under Project Settings → Environment Variables
4. Deploy → then go to Settings → Domains → add `nrana.in` and follow the DNS instructions (point your domain's A/CNAME records to Vercel as shown)

**Netlify** works the same way — "Add new site" → import from Git → set env vars → add custom domain.

Either way, DNS propagation for a fresh domain usually takes anywhere from a few minutes to a few hours.

## Project structure

```
src/
  components/       Navbar, Hero, Experience, Projects, Skills, Education, Contact, Footer
  data/
    portfolioData.js   ← all your content lives here, edit this to update the site
  App.jsx
  main.jsx
  index.css
public/
  Nitish_Resume.pdf
```
