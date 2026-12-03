# Design notes — Abuyog Scholarship Finder

- Template: ACC Marketplace ZIP, Laravel 13 / PHP 8.3 / Inertia / React 19 / TypeScript / Tailwind CSS 4.
- Retained visual system: pine green + sun gold + mist neutrals; `Bricolage Grotesque` display and `Figtree` body token definitions; existing `btn`, `section-inner`, and token utilities.
- Retained reusable UI primitives: FormField, Pagination, EmptyState, PageHeader, StatusBadge, Toast, Modal, ConfirmDialog, Charts, SiteImage. Added native EntryCard and layouts composed from the same tokens.
- Public pages use `PublicLayout` with a public navigation and disclaimer footer. Admin pages use a compact Scholarship Finder admin navigation. Guests see public pages; `/login` is admin-only and no registration page exists.
- Public information is link-only. The public app does not collect applications, fees, student documents, or grantee name lists.
- Images: marketplace category/product imagery was removed because it is not relevant to this directory. No replacement stock photography is needed; the interface uses typography, icons, and CSS surfaces to stay light and mobile-first.
- No real scholarship, TES, or aid records are seeded. Admins must verify and enter real records.
