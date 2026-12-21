# Novelverse roadmap

The sequence is deliberate: stabilize the existing prototype before adding more media types.

## Phase 0 — Product foundation

- [x] Confirm free model and Web + Android launch targets.
- [x] Create a rebuild branch without overwriting the existing main branch.
- [x] Document the target architecture and content-source rules.
- [ ] Choose one durable database and define its security model.
- [ ] Establish automated build and lint checks.
- [ ] Replace the template README and document local setup.

## Phase 1 — Webtoon MVP

- [ ] Select sources whose terms permit the exact intended use.
- [ ] Build provider adapters and normalized title/chapter models.
- [ ] Add real search, filters, title detail pages, and language selection.
- [ ] Build a vertical chapter reader with lazy-loaded pages.
- [ ] Add provider attribution and content-removal handling.
- [ ] Test API limits, errors, and low-bandwidth use.

## Phase 2 — Accounts and synchronization

- [ ] Persist favorites, follows, history, and reading progress.
- [ ] Sync across Web and Android.
- [ ] Add profile settings and account deletion.
- [ ] Implement secure admin/moderator roles and moderation logs.
- [ ] Add Firestore/SQL rules and security tests, depending on database decision.

## Phase 3 — Android release

- [ ] Package the shared client for Android (evaluate Capacitor).
- [ ] Verify authentication, deep links, navigation, and reader gestures.
- [ ] Add crash reporting and release signing.
- [ ] Test on real low- and mid-range Android devices.

## Phase 4 — Novel reader upgrade

- [ ] Replace approximate chapter splitting with real source chapter boundaries.
- [ ] Persist reading position and reader preferences.
- [ ] Add offline reading only when source rights permit it.

## Phase 5 — Films and series

- [ ] Choose a licensed metadata source.
- [ ] Choose a lawful playback or distribution partner if playback is desired.
- [ ] Add seasons, episodes, watch progress, and media detail pages.
- [ ] Reassess storage, bandwidth, hosting, and content rights before launch.

## Release gates

A feature is not complete merely because it appears in the UI. It must have real data, loading/error/empty states, authorization where applicable, tests, and a verified content-use basis.
