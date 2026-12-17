# KokoroPolls

Bilingual (English / Japanese) anime personality quiz + poll website.
Original content only — no copied text or images from any other site.
Plain HTML/CSS/JS, no build step. Made to deploy free on Vercel via GitHub.

## Structure

```
index.html          Language chooser (suggests EN/JA from browser language,
                    remembers the visitor's choice — no forced IP redirect)
en/index.html       English homepage + quiz + poll
ja/index.html       Japanese homepage + quiz + poll
assets/style.css    Responsive design (mobile / tablet / desktop ratios)
assets/app.js       Quiz questions, results, poll logic (EN + JA)
assets/favicon.svg  Site icon
assets/og.svg       Social share image
robots.txt          Search engine rules
sitemap.xml         EN + JA URLs with hreflang
vercel.json         Clean URLs + asset caching
```

## Deploy on Vercel via GitHub (free)

1. Create a new GitHub repository, e.g. `kokoro-polls`.
2. Upload **all files in this folder** to the repository root
   (index.html must be at the top level, not inside a sub-folder).
3. Go to vercel.com → **Add New → Project** → import the GitHub repo.
4. Framework preset: **Other**. Build command: leave empty. Output: leave default.
5. Click **Deploy**. Your site will be live at `https://<project>.vercel.app`.

Every time you push a change to GitHub, Vercel redeploys automatically.

## Before going public — checklist

- [ ] If your Vercel URL is not `kokoro-polls-uiux-desinger.vercel.app`, find-and-replace
      `kokoro-polls-uiux-desinger.vercel.app` in all files with your real domain
      (canonical, hreflang, Open Graph, robots.txt, sitemap.xml).
- [ ] Add the site to **Google Search Console** and submit `sitemap.xml`.
- [ ] Add **Google Analytics (GA4)** tag where marked in en/ja index.html.
- [ ] Poll percentages currently use demo seed numbers in `assets/app.js`
      (labelled on the page). Connect a real vote counter (e.g. a free
      database/API) before promoting the poll as real results.
- [ ] Write real About / Privacy / Contact pages before applying for AdSense.

## Money note (important)

Vercel's free Hobby plan is for personal, non-commercial use. Use it to
launch and test. When the site starts earning (ads), move to a custom
domain + commercial hosting (or Vercel Pro) so you stay within the rules.
AdSense also normally needs a custom domain, original content, traffic,
and Privacy/Contact pages.

## Adding a new quiz

Edit `assets/app.js`: copy the questions/results structure for both `en`
and `ja`, and add a card linking to it on both homepages. Always publish
the English and Japanese versions together.
