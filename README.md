# Kripal Singh Rathore – Portfolio

Static site (plain HTML/CSS/JS, no build step). Hosted on GitHub Pages.

## How to update (for Kripal and for any AI)

**Edit only `content.js`.** Everything on the page comes from it:

| What | Where in content.js |
|---|---|
| Name, role, intro, location | top fields |
| Email / phone / LinkedIn / resume | `contact` |
| Headline numbers | `stats` (write the date you checked them) |
| Big 16:9 films | `featured` |
| Vertical Shorts / Reels | `shorts` |
| eSchoolApp brand videos | `brand` (`vertical: true` for Shorts) |
| Videos stored in this repo | put the .mp4 in `videos/`, then add it to `localVideos` |
| Tools and systems built | `projects` |
| Process steps, skills | `process`, `skills` |
| Jobs | `experience` |
| Certificates, awards, milestones | `achievements` |

A video's `id` is the 11 characters after `watch?v=` or `shorts/` in its YouTube link.
Video files in `videos/` should stay under 25 MB each (GitHub web upload limit; compress if bigger). Unlisted YouTube videos work too, but putting them here makes them findable by anyone.

Rules for AIs editing this repo:
1. Keep every fact true. Don't invent numbers, clients, awards or dates.
2. Add, don't delete, unless Kripal asks. Keep old content in git history.
3. Write a clear commit message saying what changed and why.
4. No salary, health, family or private details on the site.

GitHub Pages publishes every push to `main` within a minute or two.
