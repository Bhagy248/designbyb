# designbyb.in — Design by B

Portfolio site for Bhagyashri Yewale. Built with [Astro](https://astro.build) as a static site, hosted on Netlify.

## Editing content (no coding needed)

| What | Where |
|---|---|
| Email, LinkedIn, services, timeline, tools, form options | `src/data/site.ts` |
| Case studies (one file each) | `src/content/work/*.md` |
| Home page text | `src/pages/index.astro` |
| About page text | `src/pages/about.astro` |
| Colours, fonts, spacing | `src/styles/global.css` (top of the file) |
| Images (portrait, case-study screens) | put them in `public/` and reference them as `/filename.jpg` |

You can edit any file directly on GitHub (pencil icon → Commit). Netlify rebuilds and publishes the site in about a minute.

### Case study files
Each file in `src/content/work/` starts with settings between `---` lines (title, domain, role, scope…), then the write-up in plain Markdown:

- `## Heading` for sections, `### Heading` for sub-sections
- `![Description of image](/work/freight-hero.png)` for images (put the file in `public/work/`)
- `status: ready` once the write-up is complete
- `hero: /work/freight-hero.png` and `heroAlt: ...` to show a large image under the intro

If a case-study file has no write-up yet, the page shows a "full case study in progress" note automatically.

## Contact form
The form on `/start` uses Netlify Forms (form name: `project`). Submissions appear in Netlify → Site → Forms. Turn on email notifications there: Forms → Form notifications → Add notification → Email.

## Running it on a computer (optional)
```
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # builds the site into dist/
```

## Monthly checklist
- Check Netlify → Forms for any enquiries that weren't emailed.
- Update at least one case study or add a project.
- Check the site on your phone.
- Look at Search Console (once set up) for pages with errors.
