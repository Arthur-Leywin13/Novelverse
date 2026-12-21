# Novelverse architecture

## Product shape

Novelverse is one free product with two launch clients:

- Web: responsive React application.
- Android: Android package using the shared application UI where practical (Capacitor is the initial candidate; native playback/offline features can use native modules later).

Both clients use the same identity, API, catalog, and user-library services. Do not create separate Web and Android databases.

## High-level components

```text
Web client ─────┐
                ├── Novelverse API ─── PostgreSQL / managed database
Android client ─┘         │
                          ├── Authentication / authorization
                          ├── Catalog and provider adapters
                          ├── User library (favorites, follows, progress)
                          ├── Reader chapter metadata
                          └── Moderation and admin tools

Provider adapters:
  - MangaDex (only within its current acceptable-use policy)
  - Licensed / creator-submitted webtoon sources
  - Project Gutenberg metadata and public-domain text
  - Future licensed film and series metadata/playback providers
```

## Domain model

Use a unified catalog with explicit media types rather than separate unrelated products.

- `titles`: id, type (webtoon | novel | film | series), title, synopsis, language, status, cover, source/provider, source_id, rights_profile, created_at, updated_at.
- `creators`: authors, artists, studios, publishers.
- `title_creators`: title-to-creator relationships and roles.
- `genres`: normalized genres and tags.
- `chapters`: title_id, number, title, language, source_id, published_at, availability.
- `chapter_pages`: chapter_id, position, asset reference; store only assets Novelverse is authorized to host or proxy.
- `seasons` and `episodes`: reserved for future series support.
- `users`: Firebase UID or backend identity mapping, public profile fields, timestamps.
- `user_favorites`: user_id, title_id, created_at.
- `reading_progress`: user_id, title_id, chapter_id, position, updated_at.
- `follows`: user_id, title_id, notification preferences.
- `comments`: user_id, target, body, moderation state, timestamps.
- `provider_policies`: provider, attribution text, allowed operations, image-delivery rules, commercial restrictions, removal workflow.

Keep provider identifiers unique per provider. A title from one provider must not be assumed to be the same edition as a title from another provider without reconciliation.

## Provider adapter contract

Each provider adapter should expose a small normalized interface:

- `searchTitles(query, filters, pagination)`
- `getTitle(providerId)`
- `listChapters(providerId, pagination)`
- `getChapter(providerChapterId)`
- `getReaderPages(providerChapterId)` only where permitted

Adapters must also expose their policy metadata: attribution, whether chapter reading is permitted, whether proxying/hotlinking is permitted, rate limits, content removal procedure, and whether ads or other monetization are prohibited.

Never scrape a source, bypass authentication, remove watermarks, or proxy protected images unless the provider's terms and rights explicitly permit it.

## Authentication and security

- Firebase Auth is already present in the prototype; it may remain the identity provider initially.
- Firestore is initialized in the current code but not used by the application.
- Decide between Firestore and a SQL backend before implementing durable data. Do not maintain two competing sources of truth.
- If Firebase is retained, use server-enforced custom claims for admin/moderator roles and strict Firestore Security Rules.
- Never trust a role, UID, price, or moderation flag supplied only by the client.
- Never put service-account credentials or private provider keys in frontend code.
- Validate and rate-limit comments, searches, and write endpoints.
- Add account deletion and data export paths before public launch.

## Android and Web

- Keep responsive navigation and readers in the shared React app.
- Evaluate Capacitor for packaging the shared frontend as Android.
- Test Google/email sign-in in both browser and Android WebView; redirect/popup flows may differ.
- Support deep links to titles and chapters.
- Add offline downloads only for content whose license permits local storage.
- Web and Android must share the same account and sync API.

## Reliability and cost

The project has a zero-dollar starting budget. Prefer free tiers for development, but treat quotas and sleeping services as constraints, not as production guarantees.

- Cache provider metadata and cover responses where permitted.
- Respect rate limits and implement backoff for 429/5xx responses.
- Avoid fetching every chapter or page during catalog rendering.
- Track provider attribution and content removal requests.
- Add error monitoring and backups before inviting a large audience.

## Current prototype gaps

- Favorites, history, comments, and admin catalog edits are React state only.
- Firebase Auth exists, but no Firestore reads/writes were found in the current App component.
- Admin UI is explicitly a local demonstration; no secure admin authorization exists.
- The reader divides fetched public-domain text into approximate chunks, not source-authentic chapters.
- The current catalog is a static seed list with optional Gutendex enrichment.

These are known migration tasks, not completed capabilities.
