# Project memory

## Product intent & audience

- Multilingual personal portfolio (single-page, informational, no auth/backend/db/payments/admin) for Sarbasova Aziza, a KBTU student.
- Sections: Home, About/Education, Learning/Skills, Projects, Interests/Achievements, Future Plans, Contact, Privacy.
- Audience: prospective employers/collaborators; professional, honest content — no editing notes, disclaimers, or placeholder talk visible.

## Brand personality & voice

- Creative, elegant, editorial; distinctive rather than template-like.
- Professional, concise tone; no exaggerated claims, generic phrases, or fabricated facts.

## Visual design & UX direction

- Palette: warm muted terracotta/peach, cream, deep charcoal.
- Typography: Fraunces (serif display headings, via Google Fonts) + Manrope (sans body).
- Generous whitespace; subtle motion only where it aids usability; reduced-motion support.
- Accessibility: semantic HTML, keyboard navigation, visible focus states, readable contrast.
- Responsive across mobile/tablet/desktop; single-page scroll with header nav + language dropdown.
- Hero has no photo — simple full-width intro with name and buttons; all image slots removed.

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind + lucide-react; no new dependencies (Google Fonts link only).
- i18n: `src/content/en.ts` / `ru.ts` / `kk.ts` kept separate from styling; `src/i18n/LanguageContext.tsx` handles switching, updates document title + `html lang`, persists choice. English file is the structural reference; avoid `as const` on the en file (caused type mismatches).
- Every visible string translated in kk/ru/en; UTF-8 for Kazakh Cyrillic.
- Contact email: `asarbasova744@gmail.com` (mailto "Email me" button), single source shared across all three languages.
- All editing-note/disclaimer strings removed from site content and components. Do not reintroduce similar wording.
- Three project descriptions are short professional summaries based only on existing site info: Uyde (team marketplace concept), Smart KBTU (campus app concept with classmates), coursework (database and small software projects). Titles, images, layout, hover effects untouched.
- `PortraitPlaceholder.tsx` deleted (unused); no photo slots anywhere. Site has no local images — fonts load from Google Fonts.
- Huawei ICT achievement card retained in `src/sections/Interests.tsx` (delete there if inapplicable).
- KBTU programme name left as "to be confirmed" in all three language files.
- No private info beyond the user-provided contact email.
- Path alias `@/` → `src/`; global design/instruction rules live in `.bolt/prompt` (not restated here).

### Deployment readiness (InfinityFree shared hosting)

- `npm run build` verified working; production output generated in `dist` (`index.html` + `assets/`).
- Config changed so asset paths are **relative** — required for InfinityFree subdomains/subfolders. Don't revert to absolute base paths.
- Fully static site — no changes needed for shared hosting; no backend/auth/db to be added.
- Deployment instructions given to user: export project ZIP from Bolt (no `node_modules`), build locally (`npm install && npm run build`) or use prebuilt `dist` if exported, upload contents of `dist` into `htdocs` via FTP (FileZilla, host `ftpupload.net`, port 21).
- Explicitly communicated: deployment and real-mobile testing NOT done; only build verified. Free-tier security-check page/slowness noted as normal.

## Open questions & assumptions

- Confirm official KBTU programme name.
- Huawei ICT achievement pending verification.
- Kazakh/Russian translations were assistant-written — need native-speaker review before publishing.
- Skills, language levels, and some section copy remain honest drafts awaiting user confirmation.
- Deployment not yet performed; user must build and upload. After upload, verify the site on phone/desktop in all three languages.
- If the recurring preview error (previously diagnosed as stale connection) recurs after refresh, investigate further.