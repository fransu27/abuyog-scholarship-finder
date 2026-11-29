# Build progress

- [x] Phase 0 — Recon: inspected ACC Marketplace structure, stack, token system, layouts, and guest/auth handling. Wrote DESIGN_NOTES.md.
- [x] Phase 1 — Cleanup + data: removed marketplace migrations/models/controllers/routes/tests, added entries/suggestions/link_reports/settings schema, Entry model scopes/accessors, admin seeder, and simplified admin-only user authentication.
- [x] Phase 2 — Layouts + shared components: added PublicLayout, AdminLayout, EntryCard, field styles; retained ACC Marketplace palette and reusable shared UI primitives.
- [x] Phase 3 — Public pages: home, browse/filter/sort, entry details, TES, stored-URL click tracking, and public routes.
- [x] Phase 4 — Public forms + static pages: deadlines, suggestion intake, broken-link reporting, About, Privacy/Disclaimer, honeypot fields, and route throttles.
- [x] Phase 5 — Admin: dashboard, entry CRUD/publish/verify/archive, suggestion review, link reports, lookup lists, and site settings.
- [~] Phase 6 — Hardening and docs: security and accessibility pass completed at source level; README and browser checklist added. PHP syntax scan passed. Runtime tests and Vite production build remain unverified because this build environment has no Composer `vendor` dependencies and dependency installation did not complete (`vite` is unavailable).

## Decisions / limitations
- No real scholarship, TES, or aid records were invented or seeded.
- Admin accounts are created from `ADMIN1_*`, `ADMIN2_*`, and `ADMIN3_*` environment variables.
- Marketplace-specific photos and features were removed; no unrelated stock imagery was retained.
- Public pages are guest-accessible; `/admin` requires an authenticated admin. There is no public registration or password-reset flow.
- The admin uses a compact layout based on the ACC Marketplace color, typography, and spacing tokens.
- Before deployment, install Composer and npm dependencies, then run `php artisan migrate --seed`, `npm run build`, and `php artisan test`.
