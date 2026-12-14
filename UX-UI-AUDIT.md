# SJCET Palai Website — UX/UI Audit

Date: 14 December 2026
Scope: the Next.js app in `src/` (shared components, home page, department pages, amenity pages, accreditation pages, WordPress fallback renderer, global styles). Content in `public/` and the WordPress CMS was not reviewed.

## Verdict

The site is technically sound and visually consistent. It uses one Apple-style system: large semibold type with tight tracking, `#f5f5f7` surfaces, `#0071e3` pill buttons and thin `black/[0.06]` borders. Nothing looks broken on desktop or mobile.

The problem is not quality. It is sameness. Almost every block is a rounded grey card with a title and a link, so the eye finds no landmarks. A visitor cannot tell quickly what is important, what is a document, what is an event and what is a page link.

The fixes below are ordered by impact per hour of work. Items 1 and 2 remove most of the repetition.

---

## High severity

### 1. Every document looks the same, and the card hides what the file is

**Problem:** `DocCardsGrid` prints a title, an optional tiny tag, and two buttons. It does not say if the file is a PDF, Word file, spreadsheet or image, and it does not say when the file was published or how big it is. A student looking for "the current exam calendar" must open each card to find out. The two buttons also sit beside the title, so long titles wrap under them on a narrow phone.

**Location:** `src/components/DocCardsGrid.tsx` — used on 20+ pages (`/nba-2`, `/kirf`, `/iso`, `/results`, `/exams`, `/forms`, `/instructions`, `/exam-calendar`, `/exam-timetable`, `/series-exam`, `/iqac`, `/nirf`, `/policy-documents`, department pages, alumni page).

**Solution:** Add a file-type chip (PDF, DOC, XLS, IMG, FILE) taken from the URL extension. Add an optional `meta` line to `DocItem` for a date or file size. On small screens put the buttons on their own row under the title.

**Status:** Done in this pass.

### 2. The home page says nothing in its first second

**Problem:** The hero is a full-bleed campus video. It looks good, but it carries no fact a prospective student needs: no programme count, no accreditation, no intake. The same information appears again in the dark "Autonomous. Accredited. Future-Ready." band immediately after the hero, and again in the admissions band. The visitor reads the same claims three times before reaching a link that helps.

**Location:** `src/components/VideoHeroSection.tsx`, then the three bands at the top of `src/components/HomeClient.tsx`.

**Solution:** Keep the video, but put one line of real facts on it (UGC and KTU autonomous since 2024, NBA and NAAC accredited, 12 departments). Delete the duplicate dark accreditation band, or turn it into three short proof points with links to `/nba-2`, `/naac` and `/nirf`.

### 3. Accreditation pages have no summary line

**Problem:** `/nba-2`, `/kirf`, `/iso` and `/policy-documents` drop the visitor straight from the page title into a grid of PDFs. The visitor must open documents to learn what accreditation covers which programmes, what the current validity is, or what KIRF is. On `/kirf` the page never spells out what the ranking framework is for.

**Location:** `src/app/nba-2/page.tsx`, `src/app/kirf/page.tsx`, `src/app/iso/page.tsx`, `src/app/policy-documents/page.tsx`.

**Solution:** Add one plain sentence under each page subtitle that answers "what is this, and what should I open first?" Keep it to one sentence, above the document grid.

**Status:** Done in this pass for the NBA, KIRF, ISO, Medicare, banking and location pages.

### 4. The header and footer are exhaustive link dumps

**Problem:** The desktop header has two tiers and seven controls (Info For, Quick Links, PDFs & Notices, Search, MySJCET, Apply, plus six menu categories). The footer lists every menu item again. A newcomer cannot find the three things they came for: admissions, results and contact. Hover-free click menus are good, but there are too many entry points.

**Location:** `src/components/SiteHeader.tsx` (tier 1 utility bar), `src/components/SiteFooter.tsx`.

**Solution:** Cut the utility bar to three items: Search, MySJCET, Apply. Move "Info For" and "Quick Links" into the mobile menu and the footer. In the footer keep six short columns and put the contact block and a single line of legal links at the bottom.

---

## Medium severity

### 5. WordPress fallback pages all look like articles

**Problem:** `WpPageRenderer` renders every unknown route the same way: a big title, then the raw WordPress HTML. An event page, a notice page and a flipbook page therefore read as long articles. None of them shows a date, a venue or a registration link in a fixed place.

**Location:** `src/components/WpPageRenderer.tsx` (182 lines).

**Solution:** Detect three content shapes (event, notice or circular, flipbook) and render a small summary block above the HTML: date and venue for events, issue date and department for notices, a "Open publication" button for flipbooks.

### 6. The document hub is a flat list

**Problem:** `/documents` shows all PDFs in one long grid. Academic calendars, accreditation certificates and mandatory disclosures sit next to each other with no grouping. The only order is the order in the data file.

**Location:** `src/app/documents/page.tsx`, `src/data/pdfs.ts`, `SITE_DOCUMENTS`.

**Solution:** Group the documents by category with a sticky category strip, and add a year filter. Reuse the `tag` field already in the data.

### 7. The home bento tiles have no visual hierarchy

**Problem:** Six tiles use two colours and one shape. Tile 1 (exam updates) and tile 6 (PDF vault) look equally important, although one is time-sensitive and the other is permanent. Two dark tiles with black backgrounds sit next to each other and read as one block.

**Location:** `src/components/HomeClient.tsx`, the 2-column bento section, tiles 1–6.

**Solution:** Give each tile a different role: one action tile (Apply), one time-sensitive tile (updates, with a "new" marker), then reading tiles. Use a size difference (one full-width tile) rather than a colour difference.

### 8. No skip structure for keyboard and screen-reader users on long pages

**Problem:** The header is fixed and around 90 px tall, so anchor links and in-page jumps land under it. Some long pages also start with a 40-link menu, and a keyboard user must tab through all of it before reaching the content.

**Location:** `src/components/SiteShell.tsx`, `src/app/globals.css`.

**Solution:** Add `scroll-margin-top` to headings, add a "Skip to content" link as the first focusable element, and give `main` an id.

---

## Low severity

### 9. Mixed type sizes for the same kind of text

**Problem:** Body copy appears at `13.5px`, `14px`, `14.5px`, `15px` and `17px` for no clear reason. Small labels use three different letter spacings (`0.08em`, `0.1em`, `0.12em`).

**Location:** across `src/components/*` and `src/app/**`.

**Solution:** Pick one body size (15px) and one small size (13px), and one label tracking value (0.1em). Add them as Tailwind theme tokens in `globals.css`.

### 10. Emoji and arrow glyphs mixed with icon components

**Problem:** Some links end in `↗` or `›` typed as text, while other links use `lucide-react` icons. The glyphs differ in size and alignment between browsers.

**Location:** `src/components/HomeClient.tsx`, `src/components/SiteHeader.tsx`, various page files.

**Solution:** Replace typed glyphs with the matching Lucide icon so every arrow has the same size and baseline.

### 11. Images have no width and height

**Problem:** Several `<img>` tags in the home page and headers set only `className`. The browser must wait for the image to learn its shape, which pushes text down as the page loads.

**Location:** `src/components/HomeClient.tsx` (logo, admission image), `src/components/SiteHeader.tsx` (crest).

**Solution:** Use `next/image`, or add explicit `width` and `height`.

### 12. Page preview images are inconsistent in size

**Problem:** Some routes fell back to the small default preview image while others had a dedicated one, so shared links showed different sizes. `/nba-2` used a 400×334 photo.

**Location:** `src/lib/metadata.ts`, `PAGE_OG_IMAGES`.

**Solution:** Done in an earlier pass for `/nba-2`. Finish the check for every route in `PAGE_OG_IMAGES` and use an image of at least 1200×630.

---

## Suggested order of work

1. Item 1 — document card (done).
2. Item 3 — one summary sentence per page (done for six pages).
3. Item 2 — home hero facts, remove the duplicate band.
4. Item 4 — header and footer reduction.
5. Item 6 — grouping in the document hub.
6. Items 7–12 — polish.

## What was not checked

- No browser test was run. All findings come from reading the code.
- Contrast ratios were not measured with a tool.
- Content accuracy, spelling and the WordPress source data were not reviewed.
