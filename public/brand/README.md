# public/brand/

Brand assets for reuse in slides, posters and profiles.

The name is set in plain text rather than shipped as an image:

- `src/components/Logo.astro` — the name in the header
- `public/favicon.svg` — the browser tab icon
- `public/og/lumi-og.svg` — the card shown when a link to the site is shared
  (`npm run og` rebuilds the PNG next to it)

Colours:

| Token          | Value     | Use                                  |
| -------------- | --------- | ------------------------------------ |
| Accent         | `#4B40B2` | links, figures                       |
| Accent (dark)  | `#2F2879` | the lab name, hover states           |
| Accent (soft)  | `#E6E3F8` | highlighted boxes in figures         |
| Text           | `#1C1E29` | headings and body text               |
| Muted          | `#5D6273` | secondary text                       |
| Line           | `#E2E3EA` | thin rules and borders               |
| Soft           | `#F4F4F8` | footer, plain boxes in figures       |
| Background     | `#FFFFFF` | page background                      |

Typeface: Pretendard for Korean and Latin, self-hosted in
`src/fonts/pretendard/` (SIL Open Font License 1.1).
