# Glory Isi Abohi — Portfolio

A React + Tailwind CSS portfolio built from the Figma design. Dark, teal-accented, with scroll reveals, a tilting hero portrait, interactive capability tabs, case-study modals, a working contact form and a generated CV download.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

Production build:

```bash
npm run build
npm run preview
```

## What's included

- **Responsive layout** — desktop, tablet and mobile, with a full-screen mobile menu.
- **Scroll effects** — top progress bar, reveal-on-scroll sections, active nav tracking, animated marquee, back-to-top.
- **Interactions** — 3D tilt on the hero portrait, hover states on cards, animated capability tabs, case-study modals (Esc / backdrop close), copy-to-clipboard contact details.
- **Working buttons** — every nav item scrolls to its section, "View my work" jumps to the work section, "Download CV" generates a PDF with `jsPDF`, project cards open a case-study modal, email/phone links use `mailto:` / `tel:`.
- **Contact form** — validates, then either posts to an endpoint or opens the visitor's email app with the message prefilled.

## Where to edit content

Almost all copy lives in `src/data/site.js`:

- `site` — name, email, phone, location, social URLs, hero and about text, CV summary/skills.
- `projects` — the four case studies (descriptions, tags, roles, challenge/approach/outcome).
- `capabilities` — the interactive tabs and their tool lists.

## Images

Images are in `public/images/`:

- `portrait.png` — the hero/about portrait (transparent PNG).
- `*-media.png` — project previews cropped from the design.
- `analytica-browser.png` — the featured website mockup.

Replace them with higher-resolution exports at the same filenames and everything updates automatically. The portrait is displayed with `object-cover object-top` in a 4:5 frame, so a similar crop works best.

## Social links

`site.socials` currently points at the LinkedIn and GitHub home pages. Swap in the real profile URLs in `src/data/site.js`.

## Contact form backend (optional)

Out of the box the form opens the visitor's email client — no backend needed. To collect submissions instead, set an endpoint (Formspree, Basin, your own API) in a `.env` file:

```bash
VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-id
```

The form will `POST` JSON (`name`, `email`, `subject`, `message`) to that URL.

## CV

`src/lib/cv.js` builds the PDF from `site.cv` and the project list. Update the summary, skills and education there. The current education line (`B.Sc. Anatomy`) is the only detail carried over from the design — add dates or an institution if you want them.

## Tech

- React 18 + Vite
- Tailwind CSS 3
- Framer Motion
- Lucide icons
- jsPDF
- Self-hosted Inter + JetBrains Mono (`public/fonts/`), so typography works offline and without Google Fonts.
