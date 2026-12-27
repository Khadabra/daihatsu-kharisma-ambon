# ARCHITECTURE.md: Daihatsu Kharisma Sentosa Ambon (WordPress)

## High-Level Architecture

Zero paid dependencies, pure native WordPress Classic PHP architecture with strict separation of concerns:

- **Companion Plugin (`plugins/kharisma-core`)**: Owns ALL dealer data structures, custom post types, taxonomies, meta boxes, media gallery pickers, dealer settings, inquiry lead handling, public FAQ REST API, and optional starter content seeder.
  - Deactivating or switching the theme NEVER deletes vehicles, sales profiles, FAQs, inquiries, or dealer settings.
- **Custom Classic Theme (`themes/kharisma-dealer`)**: Owns ONLY presentation, responsive layout templates, modular template parts, CSS design tokens, vanilla JS interactions, and the accessible FAQ chatbot UI.
  - Safely falls back if `kharisma-core` is temporarily deactivated (zero PHP fatal errors).

## Minimum Compatibility

- WordPress: `6.0+` (tested on latest available runtime)
- PHP: `8.0+`
- Database: MySQL `5.7+` / MariaDB `10.4+` (or SQLite via WordPress Playground for testing)
- External dependencies: None required (Google Fonts `Plus Jakarta Sans` loads gracefully with system font fallback).

## Custom Post Types & Taxonomies (`kharisma-core`)

| Slug | Label | Public | Archive / Rewrite | Purpose |
|---|---|---|---|---|
| `ks_vehicle` | Unit Mobil | Yes | `/mobil/` | Vehicle catalog with price, specs, variants repeater, and photo gallery. |
| `ks_vehicle_category` | Kategori Mobil | Yes | `/kategori-mobil/` | Hierarchical taxonomy (MPV, SUV, Hatchback, Niaga, LCGC). |
| `ks_sales` | Tim Sales | Admin-managed | No single archive | Sales consultant profiles rendered on Homepage spotlight and Tim Sales page. |
| `ks_faq` | FAQ Chatbot | No (Admin + REST) | None | Structured Q&A items with synonyms/keywords and suggested flag. |
| `ks_faq_category` | Kategori FAQ | No | None | Admin organization for FAQ entries. |
| `ks_inquiry` | Pesan & Booking | No (Private Admin) | None | Stores Contact and Booking Servis submissions safely without relying on `wp_mail()`. |

## Dealer Settings (`kharisma_dealer_settings`)

Single WordPress option managed under **Dealer Daihatsu > Pengaturan Dealer** (`manage_options`):
- `dealer_name`, `dealer_short_name`
- `address`, `phone`
- `whatsapp_sales`, `whatsapp_service`
- `email` (optional, NOT exposed in public FAQ REST API)
- `hours_weekday`, `hours_saturday`, `hours_sunday`
- `maps_url`, `maps_embed_src` (restricted strictly to `https://www.google.com/maps/embed` prefix)
- `instagram_url`, `facebook_url`
- `chatbot_enabled`, `chatbot_greeting`

## Public REST API (`kharisma/v1`)

1. `GET /wp-json/kharisma/v1/faq`
   - Permission: public (`__return_true`).
   - Returns ONLY safe public fields: `faqs[]` (`id`, `question`, `answer`, `keywords`, `category`, `suggested`) and `dealer` (`name`, `whatsapp_url`, `phone`, `greeting`).
   - Never returns admin emails, user data, inquiry records, or private options.
2. `POST /wp-json/kharisma/v1/inquiry`
   - Permission: public with WordPress nonce verification (`X-WP-Nonce` or `ks_inquiry_nonce`) plus honeypot field.
   - Sanitizes and saves lead into private `ks_inquiry` post and returns confirmation message + prefilled WhatsApp handoff URL.
   - Also supported via standard HTML POST fallback to `admin-post.php?action=kharisma_submit_inquiry`.

## Theme Template Map

| Page / Route | Template File |
|---|---|
| Homepage | `front-page.php` |
| Tentang Kami | `page-about.php` |
| Katalog Mobil | `archive-ks_vehicle.php` (plus `taxonomy-ks_vehicle_category.php`) |
| Detail Mobil | `single-ks_vehicle.php` |
| Servis & Bengkel | `page-service.php` |
| Lokasi Dealer | `page-location.php` |
| Tim Sales | `page-sales.php` |
| Hubungi Kami | `page-contact.php` |
| Berita & Promo | `home.php` |
| Detail Artikel | `single.php` |
| Fallback Page / Index / 404 | `page.php`, `index.php`, `404.php` |
| FAQ Chatbot Widget | `template-parts/faq-chatbot.php` (loaded in `footer.php`) |

## Security Controls

- `defined( 'ABSPATH' ) || exit;` in every PHP file.
- `wp_nonce_field()` and `wp_verify_nonce()` on all meta boxes, seeder actions, and frontend forms.
- `current_user_can()` checks on all saves and admin actions.
- `sanitize_text_field()`, `sanitize_textarea_field()`, `esc_url_raw()`, `absint()`, `wp_kses_post()` on input; `esc_html()`, `esc_attr()`, `esc_url()` on output.
- No raw SQL queries, no `eval()`, no dynamic shell execution, no hardcoded credentials.
- Deactivation hook flushes rewrite rules only; uninstall does not auto-purge user content.
