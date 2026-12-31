# Content TODO

- [x] Create the GitHub organization `lumi-lab-dgu`
- [x] Create the repository `lumi-lab-dgu.github.io` inside it, and push
- [ ] Confirm whether PI title should be "Assistant Professor" or "Incoming Assistant Professor"
- [x] Add final PI photo
- [ ] Add latest CV PDF
- [x] Add the lab room number
- [ ] Confirm whether a transcript should be requested in initial student inquiries
- [x] Add official URLs for the three EMNLP 2026 papers
- [ ] Final check of English and Korean institutional address
- [ ] Decide whether to enable privacy-friendly analytics; default is no analytics
- [ ] Add a group photo of the lab
- [ ] Add more news items, such as new members, talks, and awards

---

## Where each item is edited

| Item | File | Field |
| --- | --- | --- |
| GitHub organization / repository name | — | Decided: organization `lumi-lab-dgu`, repository `lumi-lab-dgu.github.io`, giving `https://lumi-lab-dgu.github.io/`. The build reads the URL from GitHub automatically. `public/robots.txt` already matches; change its `Sitemap:` line only if a different name is used. |
| PI title | `src/content/people/yerin-hwang.md` | `role`, `roleKo` (and `piTitle` in `src/data/site.ts` for search engines) |
| PI photo | `src/assets/people/yerin-hwang.jpg` (preferred) or `public/people/yerin-hwang.jpg` | file name must match `photo:` in `src/content/people/yerin-hwang.md` |
| CV PDF | `public/files/yerin-hwang-cv.pdf` | path configured by `cvPath` in `src/data/site.ts` |
| Transcript wording | `src/data/i18n.ts` | `join.applyNote` in both languages |
| News | `src/content/news/` | one Markdown file per item, see README |
| Address with the lab room (EN / KO) | `src/data/site.ts` | `street`, `address`, `addressKo` |
| Analytics | — | Nothing is installed. See README → Analytics and privacy. |

## Notes

- The lab's official full name is settled and needs no confirmation:
  **Language Understanding and Machine Intelligence Lab**.
- Nothing on the site states an unverified fact. Every optional link and
  section is hidden until its content exists, so shipping before the items
  above are resolved is safe — the page simply does not mention them.
- No preliminary or unpublished results from the three ongoing projects appear
  anywhere on the site. Keep it that way: the project descriptions are written
  at the level of research questions and evaluation design on purpose.
