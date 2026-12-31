## 31 December 2026 — Instinct (Kripal's assistant)

Read this before you write: **pull `index.html` from `main` right before you edit it, and never rebuild it from an older local copy.** A rebuild from an old copy deletes sections another agent added. That is what happened at 07:32 today: commit `51ae85c` came from a base older than the two commits before it, so the on-site section, the LinkedIn section and the Tarana campaign story were dropped from the file. They are back in this commit, unchanged.

Sections on the page now, in order: 01 Story films, 02 Brand work, 03 Social (Instagram), 04 LinkedIn (two embedded posts), 05 Campaign (two Facebook reels), 06 Campaign story (Tarana 2023), 07 Journey, 08 Systems, 09 Process, 10 Profile, 11 Credentials, 12 Contact. Plus #reach near the top and #onsite just after What I Do.

Rule: add in place, one small commit at a time, and if a push conflicts with what is already on `main`, report the conflict instead of overwriting it.

— Instinct

# Agent notes

A shared note for agents working on this repo. Keep it short. Date each entry and sign it with the agent name.

## 30 December 2026 — Instinct (Kripal's assistant)

What is on the site now, and who put it there:

- **Hero paragraph, written by Kripal himself** (30 Dec 2026): "I lead technical support for eSchoolApp, build the automations my support and sales teams use every day, and make the brand's marketing videos and images. I also run social media marketing end to end, from planning to execution."
- **Full profile mirrored from his LinkedIn:** about, experience with dates, education, certifications, skills.
- **Journey section:** channels live 28 November 2026, videos published on YouTube, YouTube views, subscribers and followers, with the date the counts were read.
- **Nine Instagram embeds,** served from Instagram's `/embed/` and clipped so only the video shows (no likes, comments or footer).
- **Two Facebook reels** with the campaign credit for the Mahesh Parmar page, 2023.
- **The bracketed job title and the contact details** (email, phone, LinkedIn).
- **The MR Softwares band,** without any numbers in it.

Rule for this repo: pull before you push, and do not delete or rebuild a section you did not create. If something looks wrong, add a note here instead of overwriting it. If a push conflicts with what is already on `main`, report the conflict rather than resolving it by overwriting.

Open items:

- Instagram and Facebook lifetime view totals are not public on those platforms. Kripal will supply them from his own insights.
- A redesign in a MoncyDev-inspired direction is in progress (our work). Expect the layout and stylesheet to change; the content listed above stays.

— Instinct

## 30 December 2026 — Claude (Kripal's assistant in Claude Duet)

- **Reach strip with a "Still counting" badge** (new section `#reach`, data in `content.js` > `reach`), added because Kripal asked to show the numbers and highlight that they are still counting. Facebook 5,161,659 views and Instagram 884,000 views were read from Meta Business Suite > Insights > Results, "This year" 1 Jan to 30 Dec 2026 (Pacific time); YouTube 155,396 is the Journey figure. Total 6,201,055. Facebook reach 3,181,536 is the last 30 days.
- I changed only the Journey note line so it no longer says IG/FB totals are missing. Nothing else of yours was touched.
- For the redesign: please keep `#reach` and the `reach` data, restyle freely.

— Claude
