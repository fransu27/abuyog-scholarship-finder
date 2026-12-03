# Abuyog Scholarship Finder

A free, public, link-only directory for scholarships, Tertiary Education Subsidy (TES) grantee announcements, and other financial assistance relevant to students in Abuyog, Leyte. Adapted from the ACC Marketplace Laravel + Inertia + React template.

## Requirements
- PHP 8.3+
- Composer
- Node.js 20+
- SQLite for local development (MySQL is supported for hosting)

## Local setup
1. `composer install`
2. `cp .env.example .env` (Windows PowerShell: `Copy-Item .env.example .env`)
3. `php artisan key:generate`
4. Create `database/database.sqlite` or configure MySQL in `.env`.
5. Set `ADMIN1_NAME`, `ADMIN1_EMAIL`, and `ADMIN1_PASSWORD` (and optional ADMIN2/ADMIN3 equivalents) in `.env`.
6. `php artisan migrate --seed`
7. `npm install`
8. `npm run build`
9. `php artisan serve`

Admin sign-in: `/login`. There is no public registration. Admin accounts are created only from the `ADMIN1_*`, `ADMIN2_*`, and `ADMIN3_*` environment variables. Never commit real passwords.

## MySQL hosting
Set `DB_CONNECTION=mysql`, `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, and `DB_PASSWORD`. Ensure PHP 8.3+ and the required Laravel extensions are available. Build frontend assets locally using `npm run build`, then upload the application including `public/build`. Configure writable `storage` and `bootstrap/cache` directories and run `php artisan migrate --force --seed` during deployment.

## Important content rules
- Publish only after an official HTTP(S) URL and a last-verified date have been recorded.
- Do not invent scholarship or TES information. The initial database contains lookup/settings data only; admins enter verified opportunities.
- Never copy or publish TES grantee name lists or student documents.
- The site never accepts applications, charges fees, contacts providers, or guarantees approval.
- Recheck links and deadlines weekly. Entries not verified in 30 days are marked stale for review.

## Browser test checklist
1. Home page and shortcut links work at desktop and phone widths.
2. Browse search, filters, sort, pagination, and shareable query strings work.
3. Entry details show dates, eligibility, requirements, verification date, disclaimer, and official link.
4. `/go/{slug}` increments outbound clicks and redirects only to the stored official URL.
5. TES page displays only published TES updates and hides the official button if no URL is configured.
6. Deadline groups show upcoming and rolling entries.
7. Suggestions remain pending and hidden until an admin approves them as drafts.
8. Broken-link reports appear in the admin report queue and can be resolved.
9. Non-admin users cannot access `/admin`; no public registration route exists.
10. Publishing is blocked until both official URL and last-verified date are present.

## Check hosting compatibility
Run `php -v` in the hosting terminal or inspect the hosting control panel's PHP version selector. The runtime must be PHP 8.3 or newer for this Laravel 13 project. Also confirm the host provides the required PHP extensions (PDO plus the selected database driver, OpenSSL, Mbstring, Tokenizer, XML, Ctype, JSON, and Fileinfo). If the host cannot run PHP 8.3+, it cannot run this project as configured.

## Low-cost/free-host deployment sequence
1. Confirm PHP 8.3+ and a supported MySQL database with the host before uploading.
2. On a local machine, install dependencies and run `npm run build`.
3. Upload the Laravel project and the generated `public/build` directory; do not upload `.env`, `vendor` from an unrelated machine, or `node_modules`.
4. Configure production `.env` values, database credentials, `APP_KEY`, and the three optional admin account groups.
5. Run Composer install on the host if available, then `php artisan migrate --force --seed`.
6. Set `APP_ENV=production`, `APP_DEBUG=false`, configure HTTPS, and make `storage` and `bootstrap/cache` writable.
7. Verify `/`, `/browse`, `/tes`, `/login`, and one published entry on the live host.
