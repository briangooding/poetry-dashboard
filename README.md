# Poetry statistics dashboard

See when, where and what your poems are about, from live Supabase data

## Live

https://briangooding.github.io/poetry-dashboard/ (sign-in required; the poems load only after signing in)

## What it does

### Inspiration map

`inspiration.html` maps poems by originality, creativity and fluidity. It opens at `https://<your-username>.github.io/poetry-dashboard/inspiration.html` and uses the same sign-in as the statistics page; if you are already signed in there, it opens straight away.

- It loads every poem's text from `public.poems` (row-level security applies as above) and scores them in the browser each time it loads. Nothing is written back to the database.
- Each poem is scored only up to its last `---` line, so the date, place and notes after it don't count. Poems under 30 words or 4 lines are left out.
- Scores are percentiles within your own poems (50 = your average). Originality is how rare the words are across your archive, creativity is how few words repeat in the first 60, and fluidity is how often a line break falls mid-phrase.
- The page contains no poem data itself; titles, tags and scores appear only after signing in.

### Dragonfly timeline

`dragonfly.html` shows how the dragonfly notebook (Dec 2018 – Mar 2022) changed, quarter by quarter and across seven stretches. It opens at `https://<your-username>.github.io/poetry-dashboard/dragonfly.html` and uses the same sign-in as the other pages; if you are already signed in there, it opens straight away.

- Each time it loads, it calls the database function `public.dragonfly_timeline()`, which computes the numbers live from `public.poems`. There is no data file to update when poems sync.
- Only the owner's account and accounts listed in the database table `analysis.page_viewers` get data back; anyone else sees the sign-in box. Listed viewers are read-only: they have no access to the `poems` tables, so the other pages show them nothing and they can't change anything. The links to the other pages appear only for the owner.
- The sign-in box also takes a plain username such as `emily`. The page turns it into `emily@poetry.invalid`, a placeholder address that never receives mail, so a username account can't use emailed sign-in links or reset its own password; the owner sets its password in Supabase (Authentication → Users).
- The page's written text (introduction, stretch descriptions, excerpts and "What never changed") is kept in Supabase (`analysis.page_text`), not in this public repository, and only a permitted signed-in account receives it. The database checks the stretch claims against the live numbers, and if one stops holding, a note under the header says which. To change the text, edit that row.
- The metrics, theme word lists, stretch dates, excerpts and claim checks live in the database's `analysis` schema.

### Tag explorer

`tags.html` compares the poems carrying any tag with the whole archive, and optionally with a second tag. It opens at `https://<your-username>.github.io/poetry-dashboard/tags.html` and uses the same sign-in as the other pages.

- Each time it loads it calls the database function `public.tag_explorer()`, which returns one compact row per poem (title, year, length, collection, tags, draft marks and the hour from the footer line). It runs as the signed-in account, so the `poems` row-level security applies: only the owner gets data back, and dragonfly viewers such as `emily` see nothing here.
- It shows the year spread (count or share of each year), the tags that appear with the chosen tag more or less often than in the archive (lift), length bands, draft marks, hour of writing, collections and a sortable list of the poems. Click a tag in the lift table to explore it, or its B button to compare. Click a poem's title in the list to read it; ← and → step through the list, and clicking a tag in the reader explores that tag. Full text is fetched from `public.poems` only when you open a poem.
- Draft marks are text patterns: `~~` struck words, short `[bracketed]` asides (not links), and a leftover `??`. The hour comes from a footer line like `MM.DD.YY HH:MM / place` after the poem's `---`.
- Your last choice of tags and filters is remembered in this browser. Open `tags.html#send` to start on a given tag.

### Mae Rim–Krabi notebook

`mae-rim-krabi.html` is a close reading of the Mae Rim–Krabi 2026 notebook ("How the poems changed": eight stretches, monthly charts, themes by month, excerpts), followed by an explorer: poems and mood by week, correlations, places, themes, tag pairs, and a searchable list with a reader. It opens at `https://briangooding.github.io/poetry-dashboard/mae-rim-krabi.html` and uses the same sign-in as the other pages.

- Each time it opens (and when you click **Refresh**) it calls the database function `public.mae_rim_krabi_dashboard()`, which reads `dashboard.poems_enriched` and `dashboard.notebook_sections` live. There is no data file to update when poems sync.
- The written analysis and excerpts are stored in `analysis.page_text` and returned by `public.mae_rim_krabi_story()`, so no poem text sits in this public repo.
- In the top bar, the notebook close readings are in their own **Notebook analyses** menu.
- The function only returns data for the owner's account; anyone else sees the sign-in box.
- It has a light/dark switch (light by default, remembered in this browser).

### Other notebook analyses

`notebook.html?n=<name>` shows a close reading of one notebook (first one: Vietnam 2025, `?n=vietnam-2025`): monthly charts, themes by month, stretches with excerpts, and every poem. The written text is a row in `analysis.page_text` with a `slug`; the page calls `public.notebook_story(slug)`, which answers only the owner. To add one, insert that row and add a line to `ANALYSES` in `shared.js`.

## How to use
- Version 1.4.0. All seven pages share one top bar (`shared.js`): page links, a notebook filter and a sun/moon light/dark switch, both remembered in this browser. Choosing Statistics in the bar resets the filter to All notebooks. A poem's notebook is its collection, or its UpNote notebook if it has none. On a notebook analysis page, picking another notebook opens Statistics with that filter. The statistics appendices start collapsed.

### How the password works

The page asks for the **email and password of your Supabase account** for the poetry project. It signs in with Supabase Auth and loads the poems with your session, so the database's row-level security decides who can read them. The existing rule only lets the owner's account read `public.poems`, so anyone else who opens the page sees nothing, even if they find the URL or the code.

The only key in `index.html` is the project's *publishable* key, which is designed to be public. No secret keys are stored in this repository.

### Signing in without a password

Signing in to supabase.com with Google is a separate login. This page uses the poetry project's own user (your email), which has its own password. If you don't know it:

1. In the Supabase dashboard, open the poetry project → **Authentication → URL Configuration** and add the page's address (for example `https://<your-username>.github.io/poetry-dashboard/`) under **Redirect URLs**. Do this once.
2. Open the page from that address, type your email, and click **Email me a sign-in link** (or **Forgot password?** to set a new password).
3. Open the emailed link in the same browser. It brings you straight into the dashboard (or to a box to choose your new password).

Email links only work when the page is opened from its web address, not as a file on your computer.

## Run locally

Open `index.html` through any static server, because email sign-in links only work from a web address, not a file:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## How it's built

### Notes

- Data refreshes each time the page loads; use **Refresh** to reload without signing in again. Your session is remembered in the browser until you click **Sign out**.
- Poems tagged `ignore`, `not-poem` or `not-poetry` are left out everywhere.
- To load quickly, the page reads poem details from the `poems_meta` view (no full text) and fetches a poem's full text only when you click its title. The view uses the same row-level security as `poems`.
- `themes.html` shows how often each theme tag appears in every quarter (share of that quarter's poems), with the poems behind each cell. It uses the same sign-in.
- Libraries load from cdn.jsdelivr.net (d3 7.9.0 and supabase-js 2.45.4).

## Deploy

### Setup

1. Create a new repository on GitHub (for example `poetry-dashboard`).
2. Upload `index.html` and this `README.md` (Add file → Upload files → Commit).
3. To open it as a website, go to **Settings → Pages**, set Source to *Deploy from a branch*, choose `main` and `/ (root)`, and save. The site appears at `https://<your-username>.github.io/poetry-dashboard/` after a minute.
   - This repository is public so GitHub Pages works on the free plan. Only the page code is visible; the poems load only after signing in.
4. Open the page and sign in with your Supabase email and password.
