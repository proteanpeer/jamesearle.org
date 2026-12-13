# jamesearle.net

James Earle's personal site: plain HTML and CSS, with no build step, no framework, and nothing to install. GitHub Pages hosts it for free.

## How it's organized

| Address | File |
|---|---|
| `/` | `index.html` (home page with the section tiles) |
| `/anc/` | `anc/index.html` |
| `/anc/tracker/` | `anc/tracker/index.html` (the ANC Tracker; `/anc/voices/`, `/anc/choices/`, `/anc/umcdev/` forward to its sections) |
| `/anc/tracker/log/` | `anc/tracker/log/index.html` (finished tasks moved off the tracker) |
| `/cv/` | `cv/index.html` (the "Career" page; the old Google Sites address is kept so existing links work) |
| `/portfolio/` | `portfolio/index.html` |
| `/community/` | `community/index.html` |
| `/press/` | redirect to `/community/` (press links live in the Community stories) |
| `/blog/` | `blog/index.html` (the "Blog" page: list of posts) |
| `/blog/ward-8-dog-park-problem/` | the dog park essay (same address as on Google Sites) |
| `/about/` | `about/index.html` (the "About Me" page) |
| `/contact/` | `contact/index.html` (the "Connect" page; embeds the Google Form) |
| `/home/`, `/work/` | redirects to `/` and `/cv/` |
| any missing page | `404.html` |

- `assets/css/site.css` is the only stylesheet. Colors and fonts are set once at the top.
- The home-page graphic (a winding trail with bursts) is a plain SVG inside `index.html`, styled by the "trail" rules in `site.css`. Its color, weight and opacity are set in the CSS; to change its shape, ask Claude to regenerate it.
- `assets/img/` holds images. `files/` holds the PDFs the pages link to.
- Links between pages are relative (`../cv/`), so the site works both at the GitHub preview address (`https://proteanpeer.github.io/jamesearle.org/`) and on the real domain. Only the 404 page uses root links, so it looks right only on the real domain.

## Editing

- **Change text:** open the page's `index.html` on GitHub, click the pencil icon, edit, and commit. The site updates within a minute or two.
- **Placeholders:** every unfinished spot has `class="todo"` and shows as a dashed yellow box. Search the repository for `class="todo` to find them all. To swap a photo placeholder for a real image, upload the image to `assets/img/` and replace the placeholder `<div class="todo ph">…</div>` with:
  ```html
  <div class="frame"><img src="../assets/img/your-photo.jpg" alt="Describe the photo" loading="lazy"></div>
  ```
  On the home page, drop the `../`. In a blog post, use `../../`.
- **Header and footer:** these are repeated on every page because there is no build tool. To add a menu item, edit the `<nav>` block in each `index.html` (or ask Claude to do it across all pages).
- **New blog post:** copy `blog/ward-8-dog-park-problem/`, rename the folder, replace the article, and add a line to `blog/index.html`.
- **Images:** keep photos under about 300 KB (around 1600 px wide is plenty). GitHub rejects any single file over 100 MB, so put videos on YouTube or Vimeo and embed them.

## Domains

The main address is **https://jamesearle.org**. jamesearle.net and jamesearle.com each have a tiny redirect site of their own (repos `jamesearle.net` and `jamesearle.com`) that forwards every path to the same page on .org.

Step-by-step DNS and GitHub setup is in `LAUNCH-STEPS.md`, kept outside this repository.
