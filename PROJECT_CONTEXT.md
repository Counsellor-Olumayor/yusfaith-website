# Project Context — Yusfaith Aluminium & Company Nigeria Limited

## Corporate Identity
- **Entity:** Yusfaith Aluminium & Company Nigeria Limited (RC: 890749)
- **Head Office:** 10, Coker Road, 3rd Floor by Traffic Light, Ilupeju, Lagos, Nigeria
- **Coverage:** Lagos, Ogun, Oyo, Lokoja, and nationwide
- **Core Scope:** Architectural aluminium fabrication, structural glazing, building finishing, burglary proof, and mosquito nets
- **Domain Target:** `yusfaithaluminium.com.ng`

## Communication & Contact Priority
- **Primary WhatsApp Number:** `0816 821 4995` (`https://wa.me/2348168214995`) — must appear first on all CTA buttons, hero/contact desks, and footer Direct Desk lists.
- **Secondary Lines:** `0803 391 6991` (WhatsApp & Calls) and `0802 367 1939`
- **Multi-User Workflow:** WhatsApp does not support dual-number auto-forwarding from a single `wa.me` link; use WhatsApp Business Linked Devices on `0816 821 4995` for shared replies, and keep secondary numbers visible below the primary desk.
- **Email:** `yusfaithaluminiumltd@gmail.com`

## Visual & Brand Rules
- **Palette:** Light-first architectural palette (`#FAFAFA`, `#FFFFFF`, `#0F172A`, `#1E40AF`) with sharp radii; no purple gradients or chat bubbles.
- **Brand Mark:** `components/BrandMark.jsx` (Folded Architectural Roof-and-Mullion emblem) — keep uncircled in web UI (`variant="light"` in header, `variant="dark"` in footer). Reserve circular seals strictly for large physical/print assets (stamps, letterheads, uniforms, signage).
- **Favicon:** `app/icon.svg` must remain a valid `<svg>` root element.

## Media, Naming & Data Flow
- **Project Image Folder:** `public/images/projects/`
- **Filename Pattern:** `[location]-[project-type]-[year]-[nn]-[angle].jpg` (lowercase, hyphenated, zero-padded angles, e.g., `ilupeju-residential-2022-01-front.jpg`).
- **Structured Data:** Store project titles, locations, years, scopes, `cover`, and `gallery` arrays in `data/projects.js` rather than stuffing metadata into filenames.
- **Spelling Standard:** Always use `"burglary"` in UI copy and alt text.
- **Photo Curation Workflow:** Batch incoming site photos (5–8 at a time) into **Hero Plate**, **Gallery Plates**, or **Cut**. Allow light enhancement (exposure, white balance, sharpness, plumb/perspective correction, minor clutter removal); disallow AI fabrication of glass, mullions, or structures.

## Client Privacy & Commendations
- **Residential / Private Clients:** Omit client names and exact street numbers; use area + year (e.g., `Residential Apartment — Ilupeju, Lagos (2022)`).
- **Commercial / Institutional Clients:** Include names only with explicit permission.
- **Commendation & Recommendation Letters:** Surface 1–2 concise quote excerpts on `About` or `Services & Projects`, link redacted PDFs in `public/docs/` if available, and blur/redact personal phone numbers, home addresses, and sensitive signatures before publishing.

## Pending Operational & Release Items
- Replace remaining Hero and Gallery placeholders with approved photos in `public/images/projects/`.
- Verify GO54 billing/invoice `#2441641` and support ticket `#QTN-100-69257` (email correction).
- Run `npm run build` with zero errors before GitHub push and Cloudflare deployment.
