# Jayaditya V — Portfolio

A responsive personal portfolio built with plain HTML, CSS and JavaScript (no build step). Ready for GitHub Pages.

## Files

- `index.html` — page content and sections
- `styles.css` — design and responsive layouts
- `script.js` — project detail pop-ups, mobile menu, scroll effects
- `certificates/` — original certificate PDFs, linked from the Credentials section

## Features

Light and dark theme (toggle in the header, remembered per browser), scroll progress bar, filterable certificates, project case-study pop-ups, a 2026 timeline, and responsive layouts for phone, tablet and desktop. Animations switch off automatically for visitors who prefer reduced motion.

## Updating the site

**Add a certificate**
1. Put the PDF in `certificates/` with a name that has no spaces (e.g. `course-name-issuer.pdf`).
2. In `index.html`, copy one `<li class="cert-card glow" data-cat="…">…</li>` block inside the Credentials section.
3. Change the title, issuer, date and the `href="certificates/your-file.pdf"`. Update the `aria-label` too.
4. Set `data-cat` to `course`, `certification` or `event` so the filters work. The certificate counter in the hero updates by itself.

**Add a timeline entry**
Copy one `<li class="reveal">…</li>` in the Journey section and edit the date, title and text.

**Add a project**
1. Copy a `work-card` block in the Work section and edit its text.
2. Add a matching entry (same `data-project` key) to `projectData` in `script.js`.

**Add your GitHub link**
Find the commented-out GitHub line in the Contact section of `index.html`, remove the comment markers and replace `YOUR-USERNAME`.

## Accuracy notes

- PLANT ATM is a 24-hour hackathon prototype. The water pump was not connected, so automatic watering is not claimed.
- AI POWERED DARK WEB ANALYSIS SYSTEM (Class XII, 2026) uses predefined CSV keywords, text-based sample data and MySQL. No trained AI/ML model or real-time crawler is claimed.
- Academia–Industry Skill Mapping Portal is a Smart India Hackathon 2026 concept, not a finished application.
- Certificate IDs and school marks are not shown on the page. Some original PDFs themselves contain IDs or roll numbers.
