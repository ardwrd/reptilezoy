# Admin R09 — initial preview foundation

This is a partial implementation of the approved design, not a production admin.
Source evidence: R09 handoff prompt, R09 QC report and the 41-page overview image.
The original R09 ZIP (130 SVG/PNG pairs including 88 states) was identified but could not be read or extracted in this session. Individual master SVG/PNG comparisons are pending. Dashboard labels, sample content and sidebar grouping are provisional. No claim of pixel-perfect fidelity.

Implemented preview routes: /admin/, /admin/dashboard/, /admin/login/, /admin/forgot-password/, /admin/reset-password/. Auth pages are demonstrations only; no credentials are persisted or sent and no authentication, reset email or password change occurs. Dashboard data is synthetic. Other sidebar actions are explicitly disabled until their modules are implemented. No backend, real customers, real inventory, actual passwords or production connectivity.

Design baseline: 1440x1000, 248px sidebar, 64px topbar, 32px content padding, 16px gutter, 12px card radius, 7px button radius, 440px auth card and 44px auth controls, Plus Jakarta Sans and Font Awesome. Admin styling is scoped separately; storefront not replaced. Existing CSS and icon dependencies reused for this first batch; shadcn/Tailwind adoption from handoff remains pending assessment and implementation.

Remaining: extract actual master archive, audit File_Index.csv and route map, implement remaining 37 master pages and 88 states, browser visual QA 1440x1000 and 1366x768, responsive/accessibility QA, backend integration in private production repository. Existing ordering policy and role/auth semantics are not changed by this preview.
