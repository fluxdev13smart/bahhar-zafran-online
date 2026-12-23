# Project Architecture Rules

- Keep loader completion state at the app root and pass readiness down explicitly so entrance animations cannot run behind the loading screen.
- Keep ingredient imagery as shared public paths (`images` in src/content.ts) used by both product views and the loader, so readiness checks match the media visitors see.
- Pages are prerendered for English and Arabic: every text change goes in both languages in src/content.ts, and components must render without `window`.
- Use the existing Button component for redesigned controls, preserving specialized animation classes for map and WhatsApp actions.
