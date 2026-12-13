# FOSS Guide — Kandaga Library

> Dedicated guide & pages promoting Free and Open Source Software (FOSS) as
> alternatives to commercial/cracked software used in university research.
> Goal: reduce illegal software usage by showing a better, legal, free starting
> point for budget-limited students and lecturers.

**Status:** Planning complete — implementation not started.
**Owner / PIC:** Chrisna Adhi Pranoto (pustakawan, Kandaga Library)
**Last updated:** 2026-12-12

---

## 1. Project summary

A new sub-section under `/panduan/` at **`/panduan/foss`**, bilingual (ID/EN),
positive-first framing: lead with cost/freedom benefits, softly explain the
risks of cracked software, then hand users practical alternatives and
migration paths. Content is self-maintained in local data modules
(**no Directus** for this section).

## 2. Routes / structure

```
pages/panduan/foss/
├── index.vue                 ← Hub landing page
├── [slug].vue                ← Full guide per tool
├── migrasi/
│   ├── index.vue             ← Migration walkthroughs hub
│   └── [slug].vue            ← e.g. mendeley-ke-zotero
├── perbandingan-biaya.vue    ← Cost comparison (commercial vs FOSS)
├── adopsi-fakultas.vue       ← Adoption guide for lecturers/faculties
└── alternatif-gratis.vue     ← "Beyond FOSS": free-tier & self-hosted options
```

Content data (self-maintained):

```
data/foss/
├── tools.ts (or .js)         ← array of tool objects
├── categories.ts             ← the 8+ categories
├── migrations.ts             ← migration guide content
└── beyond.ts                 ← free-tier / self-hosted / free-edu entries
```

## 3. Tool data model

```js
{
  slug: "zotero",
  name: "Zotero",
  category: "reference-management",
  type: "foss" | "freemium" | "self-hosted" | "free-edu",   // drives badge color
  logo: "/images/foss/zotero.png",
  tagline: { id: "...", en: "..." },
  replaces: ["Mendeley", "EndNote"],
  license: "AGPL-3.0",
  platforms: ["Windows", "macOS", "Linux"],
  summary: { id, en },            // short text for hub card
  whyForResearch: { id, en },
  features: [{ id, en }],
  migrationTips: { id, en },
  costComparison: { commercial: "Rp X/yr", foss: "Gratis" },
  install: { windows: "...", macos: "...", linux: "..." },
  officialUrl: "https://www.zotero.org",
  docsUrl: "...",
  relatedSlug: ["jasp", "qualcoder"],
}
```

## 4. Categories & tools

| Category | Replaces | Picks |
|---|---|---|
| Office suite | MS Office | LibreOffice, OnlyOffice |
| Reference management | Mendeley, EndNote | Zotero |
| Quantitative stats | SPSS | Jamovi, JASP, R + RStudio, PSPP |
| Qualitative analysis | NVivo, ATLAS.ti | QualCoder, Taguette |
| Notes & project mgmt | Notion, Trello | Obsidian, Joplin |
| BI & data analysis | Tableau, Power BI | Metabase, KNIME, Orange |
| PDF & documents | Adobe Acrobat | Okular, PDFSam Basic, Xournal++ |
| Graphics & design | Photoshop, Illustrator, CorelDraw | GIMP, Krita, Inkscape |
| Video & audio | Premiere, Audition | Kdenlive, Audacity, Olive |
| Writing & publishing | Word thesis workflows | LaTeX (TeXstudio etc.) + Zotero |
| AI-assisted reading | NotebookLM | see "Beyond FOSS" below |

## 5. "Beyond FOSS" page (`alternatif-gratis.vue`)

Framing: *"Bukan FOSS, tapi tetap legal dan gratis untuk memulai"* — removing
the "pay full price first" barrier. Entries carry badges:
`Gratis` / `Freemium` / `Self-hosted` / `Edukasi`.

- **Free tiers / freemium:** NotebookLM, Overleaf free tier, Notion free,
  Figma free, Canva free — with honest limits + pointer to the FOSS upgrade path.
- **Self-hosted:** Metabase, Outline, Paperless-ngx, Stirling-PDF — with a
  gentle "what self-hosting means" primer + consultation CTA.
- **Free for education:** GitHub Student Pack, education licenses — framed as
  "free ≠ FOSS, know the difference".

These entries appear in the main hub grid with a distinct badge color
(blue tint vs `unpad` orange for pure FOSS), filtered by `type !== "foss"`.

## 6. Narrative flow (positive-first, no moralizing)

1. **Hero:** "Perangkat lunak legal & terbuka untuk riset — mulai tanpa biaya".
2. **"Mengapa legal itu penting"** — soft card, 3 points: security risk of
   cracked installers, risk of corrupted/locked files mid-thesis, academic
   integrity habit. No scare imagery.
3. **Category grid** (8–11 cards with logos) → full tool guides.
4. **Migration strip:** "Sudah pakai Mendeley? Pindah dalam satu sore" → `/panduan/foss/migrasi`.
5. **Cost comparison teaser** → `/panduan/foss/perbandingan-biaya`.
6. **Consultation banner** — PIC profile card (below).

## 7. PIC profile card — `components/Panduan/FossConsult.vue`

Reusable on hub, tool pages, and Beyond FOSS page. Data:

- **Name:** Chrisna Adhi Pranoto
- **Role:** Pustakawan — PIC FOSS Kandaga
- **Office:** Gd. Grha Kandaga, Kampus Unpad Jatinangor
- **Email:** chrisna.adhi@unpad.ac.id (primary mailto), nethricia@proton.me
- **Social:** @nethricia — WhatsApp, Instagram, Twitter/X, Discord, Facebook, GitHub
- **Primary CTA:** existing `/kontak` form; social icons secondary (MDI icons).
- Photo: `public/images/foss/pic-profile.jpg` (placeholder slot until photo provided).
- Style: `bg-gradient-to-br from-unpad to-kandaga` header strip on `GenericBaseCard`.

## 8. UI/UX conventions (see `plans/brand-guide.md`)

- Hero: `bg-gradient-to-br from-unpad to-kandaga`, `text-4xl sm:text-5xl font-800`.
- Hub cards: reuse `GenericBaseCard` pattern — logo, "replaces X" badge
  (`bg-unpad/10 text-unpad border-unpad/20`), license pill, platform icons.
- Tool detail page: sticky left sidebar (category list, like tabbed pattern in
  `pages/panduan/index.vue`); sections with anchors: Ringkasan → Mengapa untuk
  Riset → Perbandingan Biaya (mini table) → Panduan Instalasi (tabs
  Windows/macOS/Linux) → Tips Migrasi → consultation CTA.
- Hub: client-side text filter + category chips (no backend).
- All UI strings via `i18n/lang/indonesia.ts` & `english.ts` under
  `panduan.foss.*`; authored prose holds both `id`/`en` in data files.
- Assets in `public/images/foss/` (tool logos — check usage/trademark; MDI
  icon fallback). SEO via `useSeoMeta` per page, locale-aware.

## 9. Build order & progress

- [x] **1. Data modules** — `data/foss/` (categories.ts, tools.ts, migrations.ts, beyond.ts)
      20 tools across 11 categories; 4 migration walkthroughs; 7 beyond-FOSS entries; PIC contact data
- [x] **2. FossConsult.vue** — PIC profile card component (`components/Panduan/FossConsult.vue`)
- [x] **3. Hub `index.vue`** — hero, why-legal section, category chips + search filter,
      tool grid, migration strip, beyond-FOSS teaser, consultation banner
- [x] **4. `[slug].vue`** — tool detail: hero w/ badges, sticky sidebar, summary,
      why-research, features, cost mini-table, install tabs (Win/mac/Linux),
      migration tips, related tools, consultation CTA
- [x] **5. Migrasi hub + walkthroughs** — `migrasi/index.vue` + `migrasi/[slug].vue`
      (Mendeley→Zotero, Office→LibreOffice, SPSS→Jamovi, Notion→Obsidian)
- [x] **6. Perbandingan biaya / Adopsi fakultas / Alternatif gratis pages**
      (`perbandingan-biaya.vue`, `adopsi-fakultas.vue`, `alternatif-gratis.vue`)
- [x] **7. i18n entries** — `panduan.foss.*` namespace added to both
      `i18n/lang/indonesia.ts` & `english.ts`
- [x] **8. Integration** — FOSS tab in `pages/panduan/index.vue`,
      nav dropdown entry in `composables/navMenu.ts` (id 25)
- [x] **9. Verification pass** — all routes return 200 (smoke-tested); build green
- [x] **10. Navigation system** — `FossBreadcrumb.vue` on every page (root →
      Panduan → Intro → current), `FossPageNav.vue` prev/next + back bar on all
      detail/hub pages
- [x] **11. Em-dash refactor** — all 250+ dashes replaced with per-language
      junction words (yaitu/sehingga/colons/parentheses id; which is/so/semicolons en);
      arrows → and compound hyphens preserved; zero remaining
- [x] **12. Intro homepage `/panduan/software`** — narrative landing: hero,
      3-card campus story, "three constraints" (recurring cost, vanishing access,
      piracy risks), "open path" 4 benefits, 4-step learning path, CTA to catalog;
      wired from nav menu (id 25), `/panduan` FOSS tab, and a callout strip on
      the catalog hub; all breadcrumbs now route through the intro
- [x] **13. Assets** — all 30 tool logos downloaded to `public/images/foss/<slug>/app.png`
      (Wikimedia/official sources, validated PNG; wordmarks: libreoffice, zotero,
      latex-texstudio, notebooklm). UI shows MDI icon fallback for any missing file.
- [x] **14. Example screenshots** — all 30 tools have `public/images/foss/<slug>/example.png`
      (real UI screenshots via Wikimedia/official sites/GitHub; headless Chrome captures
      for Cloudflare-blocked pages). Displayed on tool detail pages via `FossShot.vue`
      ("Tampilan Aplikasi" section), graceful fallback when missing.
- [x] **15. Detailed install guides** — `install` schema upgraded per platform:
      { download (official URL), steps (3-5 numbered, `<code>` for commands), verify,
        warning? }. Rendered as numbered timeline with green "Verifikasi" and yellow
      "Perhatian" callouts. 23 FOSS tools written in Indonesian
      (beyond-FOSS entries intentionally have no install section).
- [x] **16. Productivity expansion** — 12 new tools: Anki, Excalidraw, Logseq,
      Zettlr, Pomatez, Super Productivity, CryptPad (FOSS/self-hosted) +
      Harper, LanguageTool (writing assistants, FOSS) + Hemingway, DeepL,
      Grammarly free tier (Beyond FOSS). 2 new categories:
      Produktivitas & Fokus, Asisten Penulisan. All assets fetched
      (app.png + example.png), install guides written.
- [x] **17. OS section** — `/panduan/software/os` (license checklists incl.
      OEM/digital-license check, macOS note, KMS activator risks, DPSITD Unpad
      registration steps w/ link to support.unpad.ac.id/kebijakan/software) +
      `/panduan/software/linux` (gentle intro, myth-busting, 3 no-commitment
      try paths, 8 distros in 5 user profiles, app-equivalent table, migration
      steps, 13-term beginner glossary). New "Sistem Operasi" nav pill.
      Route fix: software.vue → software/index.vue (Nuxt parent/child conflict).
- [x] **18. Canva alternatives** — Scribus (print/DTP, graphics category) +
      Penpot promoted from beyond.ts to full catalog entry (productivity,
      self-hosted badge, Kandaga self-host plan noted). Assets fetched;
      figma-free fossPath cleared. Self-host Kandaga promises later removed
      per owner decision (institution-neutral framing). Added Doory (FOSS
      Canva-like editor, no account needed) and HyCanvas (AGPL all-in-one:
      graphics/video/docs/whiteboard) — both with fetched assets.
- [x] **19. ArtCraft expansion** — new category "3D, CAD & Motion": Blender
      (Maya/3ds Max), FreeCAD (AutoCAD 3D/SolidWorks), LibreCAD (AutoCAD 2D),
      Natron (After Effects). Commercial price points cited in cost comparisons
      (Rp 7-60 jt). All 8 assets fetched (Commons logos + UI screenshots).
      Catalog: 42 tools across 14 categories.
- [x] **20. User assets** — `public/images/foss/pic/profile.jpg` (PIC photo,
      567×849 JPEG; renamed from profile_chrisna.jpg to match the code path)
      — consulted card now shows the real photo instead of the monogram fallback.

- [x] **19. ArtCraft expansion** — new category "3D, CAD & Motion": Blender
      (Maya/3ds Max), FreeCAD (AutoCAD 3D/SolidWorks), LibreCAD (AutoCAD 2D),
      Natron (After Effects). Commercial price points cited in cost comparisons
      (Rp 7-60 jt). All 8 assets fetched (Commons logos + UI screenshots).
- [x] **21. ArtCraft Suite** — freemium entry (graphics category): 17 native
      Rust apps replacing the Adobe family (PhotoCraft/VectorCraft/LightCraft/
      PdfCraft/FilmCraft/DesignCraft/DeckCraft/WordCraft/GridCraft/CADCraft +
      7 more). Free core + paid AI credits framing. Assets fetched from
      official sources. Catalog: 43 tools across 14 categories.
- [x] **22. Reconciliation & gaps** — gap analysis of 90 referenced commercial
      products vs catalog. Added draw.io (Visio/Lucidchart replacement,
      productivity) and Gephi (network analysis, BI — cited 10k+ publications)
      with assets; GeoGebra added to Beyond FOSS (free-edu, honest non-FOSS
      framing); replaces lists extended (Zotero+Citavi, Penpot+Trello,
      Excalidraw+Visio). New migration guide: Canva → Penpot/Doory/Scribus.
      Catalog: 45 tools, 6 migration guides.

## Status: ✅ COMPLETE — all planned features built, all assets in place

## 10. Open items

- [ ] PIC profile photo (drop into `public/images/foss/pic-profile.jpg`)
- [ ] Tool logos collection into `public/images/foss/`
- [ ] Decide social link URLs for @nethricia (wa.me number? discord invite?)
- [ ] Confirm `/kontak` form is suitable as the consultation intake, or needs
      a FOSS-specific subject/category field

## 11. Reference files in this repo

- `plans/brand-guide.md` — colors/typography patterns
- `pages/panduan/index.vue` — tab pattern to extend with 4th tab "Software Libre & FOSS"
- `pages/panduan/literasi-informasi/` — card grid pattern to follow
- `i18n/lang/{indonesia,english}.ts` — i18n files to extend
- `components/Generic/BaseCard.vue` — base card component
