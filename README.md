# Al Hytham International Academy

The existing Next.js website, organized around reusable page sections and JSON content while preserving the original routes and Bengali data sources.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js. Use `npm run build` for a production build and `npm run lint` for ESLint.

## Project map

- `src/app/`: App Router entry points, global styles, and route-level metadata.
- `src/components/home/`: homepage sections, hero slider, and scroll reveal.
- `src/components/pages/ContentPage.tsx`: specialized and generic content-page layouts.
- `src/components/ui/`: shared presentation components such as section headings.
- `src/config/homepageSections.ts`: typed identifiers for homepage sections.
- `src/config/sectionVisibility.ts`: visibility switches for site-shell and inner-page sections; unlisted sections remain visible.
- `src/lib/`: JSON data access, locale handling, and small shared helpers.
- `src/types/content.ts`: types inferred from the existing JSON data accessors.
- `src/data/`: original Bengali JSON sources and shared UI messages.
- `src/data/en/`: English versions of the page and homepage datasets.

The homepage route composes independent sections using `src/data/homepage-sections.config.json`. Each entry has an `id`, `enabled` flag, and `order`; all homepage sections are enabled by default. Change `enabled` to `false` to hide a section or adjust `order` to move it. The route checks configured IDs against the typed section list.

Navigation entries are defined in the language-specific `homepage.json` files. `src/data/navigation-visibility.json` controls menu and route visibility by path; entries default to visible when omitted.

For Bengali editing steps and section/menu visibility controls, see [README_BN.md](./README_BN.md).

## Content and data

The existing Bengali JSON files remain the source of truth for their current schemas. English counterparts use the same structure. Do not rename or remove fields when updating content; update both language versions together.

- `homepage.json` and `en/homepage.json`: site details, navigation, homepage content, announcements, branches, and links.
- `pages.json` and `en/pages.json`: route content and page sections.
- `slider.json`, `gallery.json`, `fees.json`, and `teachers.json` (with matching files in `en/`): page-specific datasets.
- `messages.bn.json` and `messages.en.json`: shared interface labels and section copy.
- `demo/homepage-sections.bn.json` and `demo/homepage-sections.en.json`: separately maintained sample content for the new homepage sections. Replace all content marked as demo before publication.

Page components receive data through the accessors in `src/lib/data.ts` and `src/lib/site-data.ts`, rather than importing JSON directly. This keeps the UI separate from the current local JSON source and provides a clear place to connect an API later.

### Adding or updating content

1. Edit the existing Bengali record without changing its keys or structure.
2. Update the matching English record and keep arrays and fields in the same order/shape.
3. Keep interface labels in the corresponding `messages` files, not in JSX.
4. Run `npm run build` and `npm run lint`.

New routes belong in the page data files. Generic pages use the shared content layout; pages needing a distinct layout should have a focused template in `ContentPage.tsx` and retain their existing route.

## Languages

English is the default for first-time visitors. The BN/EN switcher stores `alhytham_locale` for one year, keeps the current URL, and refreshes server-rendered content; a saved language preference is used on later visits. The selected language also updates page metadata and the document `lang` attribute. Cookie-based server rendering means these routes are dynamic.

Only Bengali and English are implemented; both currently use left-to-right layout. Arabic translations and right-to-left layout are not yet enabled. When adding another language, extend the locale type, provide matching content and messages, and implement/test its text direction before enabling the switch.

## Forms and external links

The contact form currently opens the configured academy email client; it is not connected to a server-side submission endpoint. If the configured map URL is only an empty short-link root, the map action searches the supplied academy address instead. Login and social URLs should be verified by the academy before production use.
