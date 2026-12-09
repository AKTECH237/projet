# Changelog

All notable changes to KmerCV are documented here.

## [2.6.0] — 2026-11-05

### Phase 3 completion — layout controls and print polish

- Each template now remembers its own section order.
- Each template now remembers its own font preset.
- Added manual page breaks for Minimal, Executive, Graduate and Professional.
- Added A4 page guides in the live preview.
- Manual breaks are applied through Print → Save as PDF.
- Improved print CSS for multi-page CVs, background colours and page margins.
- Backend schema extended with `template_fonts` and `page_breaks`; auto-migration handles existing drafts.

## [2.5.0] — 2026-11-05

### Phase 2 — ATS checker and cover letters

- Added an ATS keyword checker in the new Tools tab.
- Extracts keywords and phrases from a pasted job description.
- Shows a match score, matched keywords and missing keywords.
- Clicking a missing keyword adds it to the CV skills list.
- Job descriptions stay in the browser; nothing is uploaded.
- Added a cover letter generator using CV data and job-description keywords.
- Supports Professional, Friendly and Direct tones.
- Letter output is editable, copyable and downloadable as an A4 PDF.
- Tools state is persisted in `localStorage`.

## [2.4.0] — 2026-10-28

### Phase 3 — templates and one-page fit

- Added three no-photo templates: **Executive**, **Graduate** and **Professional**.
- Executive: centred serif header, summary, two-column key skills, corporate rules.
- Graduate: clean graduate layout with large name and two-column technical skills.
- Professional: coloured header band and ATS-friendly single-column body.
- Added optional **Fit to one page** compression with six intensity levels.
- Multi-page PDF export remains available when fit is off.
- Template picker now shows seven templates with a “No photo” badge on the new ones.
- Backend schema extended with `fit_to_page`; auto-migration handles existing drafts.

## [2.3.0] — 2026-10-26

### Phase 1 — Builder polish

- Drag-and-drop section reordering with arrow-button fallback.
- Custom sections (Awards, Volunteer, Publications, Hobbies, etc.).
- 30-step undo/redo history (`Ctrl/Cmd + Z`, `Ctrl/Cmd + Shift + Z`, `Ctrl/Cmd + Y`).
- Draft rename and duplicate actions in the Drafts dialog.
- Typography presets (Inter, Playfair, Georgia, JetBrains Mono).
- Density presets (Compact, Normal, Relaxed).
- Photo shape control (Circle, Rounded, Square).
- Inline validation for required name and email fields.
- Additional shortcuts: `Ctrl/Cmd + D` duplicate, `Escape` closes modals.
- Backend schema extended with `draft_name`, `font`, `density`, `photo_shape`,
  `section_order` and `custom_sections`; existing databases migrate automatically.
- Trimmed the demo sample so the default Classic CV stays on one A4 page.

## [2.2.0] — 2026-10-26

- Renamed the application to **KmerCV**.
- Updated API service name, Docker containers and volume (`kmercv_data`).
- Added legacy `cvstudio.*` localStorage fallback.
- Pushed the project to <https://github.com/FMB237/KmerCV>.

## [2.1.0] — 2026-10-24

- Photo upload + Cropper.js square crop modal (drag, zoom, reset, re-crop).
- Cropper.js vendored for offline use.
- Fixed PDF icon rendering by rasterising SVG icons to PNG.
- One-page PDF handling for CVs that fit an A4 page.
- Cache-busted the compiled CSS and disabled asset caching for code files.

## [2.0.0] — 2026-10-23

- Replaced the dark glassmorphism workspace with a clean light UI.
- Added Classic, Academic, Marketing and Minimal templates.
- Added references, career objective, additional information and language levels.
- Added CSS versioning and a cache-safe nginx configuration.
- Initial FastAPI + SQLite + Docker release.
