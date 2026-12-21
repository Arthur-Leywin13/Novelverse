# Novelverse

Novelverse is a free entertainment platform, starting with webtoons and novels and designed to expand to films and series later.

The product will ship on **Web and Android**, sharing one backend, identity system, catalog model, and reading progress.

## Product principles

- Free to use: no paid subscription tier and no paywalled features.
- Legal content only: each provider or creator must explicitly permit the way Novelverse displays and delivers their content.
- Provider-independent: content sources are adapters, not hard-coded into the interface.
- One account across Web and Android.
- Mobile-first reading experience, accessible and low-bandwidth aware.
- Do not promise streaming or a title until its source and usage rights are confirmed.

## Initial scope

1. Webtoon discovery, metadata, covers, chapters, and a vertical reader from permitted sources.
2. Preserve and improve the existing novel catalog and reader.
3. Accounts, favorites, reading history, and progress synchronized across devices.
4. A responsive website and an Android application built from the shared frontend where practical.

Films and series are a later phase. Their catalog and playback providers will be selected only after checking licensing, territorial availability, technical terms, and operating costs.

## Current repository

This repository currently contains the original React + Vite Novelverse prototype. Authentication uses Firebase, but Firestore persistence, real authorization roles, and durable favorites/history/comments are not yet implemented. The current admin screen is a local demonstration.

## Development

```bash
npm install
npm run dev
npm run build
```

## Architecture and planning

- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Content and provider policy](docs/CONTENT-POLICY.md)

## Important content-source note

A free API does not automatically grant redistribution rights. MangaDex, for example, requires attribution to MangaDex and scanlation groups, honoring removal requests, and prohibits ads or paid services on apps that use its API. Novelverse will keep provider-specific restrictions isolated and will not monetize or republish content contrary to a provider's terms.

## Status

Early rebuild planning and foundation work. This is not yet a production-ready application.
