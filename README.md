# Cristian Ponce — Personal Portfolio

Pure **HTML, CSS, and JavaScript** portfolio. Zero frameworks, zero build tools, zero npm dependencies — ready to deploy straight to **Vercel**.

---

## Maintenance Cheat Sheet (Saan Mag-eedit?)

| Gusto mong i-update | File na bubuksan mo |
| :--- | :--- |
| Palitan ang pangalan, photo, bio, email, o social links (e.g., LinkedIn) | `js/data/profile.js` + `assets/images/profile/` |
| Magdagdag o magbawas ng skills / marquee icons | `js/data/skills.js` |
| Magdagdag ng project card (homepage + `/projects` archive) | `js/data/projects.js` (`featured: true` para lumabas din sa homepage) + screenshot sa `assets/images/projects/<slug>/` |
| I-edit ang All Projects archive page | `projects/index.html` at `js/render-projects.js` |
| Magdagdag ng OJT / work role sa Experience timeline | `js/data/experience.js` (ilagay ang pinakabago sa pinakataas) |
| Magdagdag ng bagong certificate / award / seminar | `js/data/certificates.js` + ilagay ang image sa `assets/images/certificates/` |
| Gumawa ng bagong case study page | Copy `templates/project-template.html` → paste sa `projects/<slug>.html` at palitan ang text/images |
| Mag-update ng navbar o footer sa **lahat** ng pages | `js/components/site-header.js` o `js/components/site-footer.js` |
| Magpalit ng kulay (Light/Dark) o fonts | `css/tokens.css` |

> **Note:** Naka-ignore ang `templates/` at `README.md` sa `.vercelignore` kaya hindi sila ma-publish sa live site.

---

## Local Preview

Huwag i-double-click ang `index.html` nang diretso (`file://`), dahil gumagamit ito ng root-relative paths (`/css/...`, `/js/...`) at `<script type="module">`.

- **VS Code:** Install the **Live Server** extension → right-click `index.html` → **Open with Live Server**.
- **Or Python:** Run `python -m http.server 8000` inside this folder, then open `http://localhost:8000`.

---

## Deploy to Vercel

1. Push this folder to a GitHub repository (`main` branch).
2. Go to [vercel.com](https://vercel.com) → **Add New → Project** → import your repo.
3. Keep these settings:
   - **Framework Preset:** `Other`
   - **Root Directory:** `./`
   - **Build Command:** *(leave blank / off)*
   - **Output Directory:** *(leave blank / default)*
   - **Install Command:** *(leave blank / off)*
4. Click **Deploy**.

`vercel.json` handles clean URLs automatically so `/projects/e-likas.html` works cleanly as `/projects/e-likas`.
