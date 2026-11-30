# Fazel Keshtkar’s academic website

This local Jekyll site uses the [Academic Pages](https://github.com/academicpages/academicpages.github.io) starter, its Minimal Mistakes styles, and a custom shared layout.

## Project structure

| Path | Purpose |
| --- | --- |
| `_pages/` | Markdown content and page URLs. |
| `_layouts/academic.html` | Shared header, profile sidebar, mobile menu, main content, and footer. The home hero also lives here. |
| `_includes/` | Reusable navigation lists, academic profile links, and profile identity. |
| `_data/navigation.yml` | Labels, order, and destinations for both navigation menus. |
| `_sass/` | Local Academic Pages and Minimal Mistakes styles and vendor components. |
| `assets/css/` | `main.scss` compiles the theme. `academic.css` defines the site’s layout, colors, and responsive behavior. |
| `assets/images/` | Local copy of the portrait from the university faculty profile. |
| `assets/menu.js` | Closes the mobile menu when a link is selected or Escape is pressed. |
| `_config.yml` | Site metadata, default layout, portrait path, academic profile links, Markdown settings, and URL configuration. |
| `Gemfile`, `Gemfile.lock` | Ruby dependencies and the resolved versions used for verification. |
| `_site/`, `.sass-cache/` | Generated preview output and Sass cache. Edit the corresponding source files. |
| `.gitignore`, `LICENSE` | Local build exclusions for future version control and the upstream theme license. |

| Page | Markdown file | URL |
| --- | --- | --- |
| Home | `_pages/home.md` | `/` |
| Research | `_pages/research.md` | `/research/` |
| Publications | `_pages/publications.md` | `/publications/` |
| Projects | `_pages/projects.md` | `/projects/` |
| Teaching | `_pages/teaching.md` | `/teaching/` |
| CV | `_pages/cv.md` | `/cv/` |

## Local development

Use Ruby and Bundler. The preview was verified on this Mac with Ruby 2.6.10 and Bundler 2.4.22. Jekyll 3.10.0, the Kramdown GFM parser, WEBrick, and their dependencies are recorded in the lockfile. Initial installation requires access to RubyGems and may require macOS Command Line Tools to compile native gems. VS Code is optional.

From the project folder, run:

```sh
bundle install
bundle exec jekyll serve --host 127.0.0.1 --port 4000
```

Open <http://127.0.0.1:4000/>. Press **Control+C** in the terminal running Jekyll to stop it. In VS Code, open the repository folder with **File → Open Folder**, or run `code .` from the project folder.

## Publish updates

1. Pull the latest version with `git pull --ff-only`.
2. Edit the relevant Markdown or data file in VS Code and check the local preview.
3. Review the changes in **Source Control**, stage the intended files, commit, and push to `master`. From the terminal, use `git add <files>`, `git commit -m "Describe the update"`, and `git push`.
4. Check the [Actions run](https://github.com/fazelk/fazelk.github.io/actions) and open the [public site](https://fazelk.github.io/) when deployment finishes.

GitHub Actions builds the site with Jekyll and publishes the generated files through GitHub Pages. Local editor settings, review notes, and build output stay outside version control.

## Maintenance and verification

- Update page text in the Markdown files above. Keep existing `permalink` values and heading IDs if existing links should continue to work. When adding or renaming navigation entries, check their destinations in `_data/navigation.yml`.
- Edit academic profile names and URLs under `academic_profiles` in `_config.yml`. The sidebar, mobile menu, and Publications page use that list. The matching platform icons in `assets/icons/` come from [Simple Icons](https://simpleicons.org/).
- Edit the shared title, affiliation, and contact link in `_includes/profile-identity.html`. Edit the research summary and portrait path in `_config.yml`, and the home hero in `_layouts/academic.html`.
- Refresh the browser after editing. Restart the Jekyll server after changing `_config.yml`. Use `bundle _2.4.22_ exec jekyll build` from the project directory to verify a standalone build.
- The fixed header and left sidebar stay in place on desktop. The main content and sidebar scroll independently when needed. At 64rem wide and below, the fixed header offers the page links, profile identity, and academic links through the Menu control. The page scrolls normally.

## Research organization and theme

- The sidebar uses the broad research description from `research_interests` in `_config.yml`. The biography and research statement live in `_pages/home.md`. Keep detailed topics on `_pages/research.md`, which contains five sections for AI and machine learning, NLP, generative AI and LLMs, affective computing and human-centered AI, and AI in education and intelligent tutoring.
- The palette is defined in `:root` in `assets/css/academic.css`. Academic Red (`#C8102E`) sets the header and primary accents, with Deep Red (`#A30D25`) for hover. The page uses Light Gray (`#F5F5F5`), the sidebar uses Soft Gray (`#EBEBEB`), and content uses white. Shared layout and mobile menu markup live in `_layouts/academic.html`. The new `_includes/profile-identity.html` serves both the desktop sidebar and mobile menu.
- Task 03 verification covered all six routes at 1280, 820, and 390 CSS pixels wide. At a desktop viewport 420 pixels tall, the sidebar scrolled to its Contact link while the main pane scrolled separately to the homepage section. Browser and device coverage is limited to these viewport checks in the in-app browser.

## Task 04 navigation

Every secondary page uses the shared Back link. Internal visits can return through browser history, with scroll restoration for the desktop content pane and the mobile page. Direct and external visits use the Home fallback. For a future detail page, add a `breadcrumb_parent` object in its front matter with a `title` and a site-relative `url` to show the trail to its parent section.

## Task 05 content maintenance

- Keep citations in `_data/publications.yml`. Each record stores title, authors in publication order, year, category, status, and available source, venue, and identifier fields. Add new citations to the appropriate year and order same-year entries deliberately. Recent lists select `Published` or `Accepted` records by year, using source order for ties. Set topic tags in `_data/publication_topics.yml` by DOI, or by exact title for records without a DOI. Where a preprint and published paper are versions of the same work, keep the published entry and add its open version with `open_url`.
- Update `_data/scholar_metrics.yml` only when you can read the current Google Scholar profile. Update all three metrics and the observation date together.
- Maintain projects, funding, professional activities, and news in `_data/projects.yml`, `_data/funding.yml`, `_data/service.yml`, and `_data/news.yml`. Use published records for award dates and roles. Keep news newest first. Record unresolved facts in the local migration audit.

## Task 05A change control

Follow the approved requirements and design decisions. Review current shared components before editing them. Preserve existing content, navigation, and behavior unless the owner explicitly authorizes a change. Content migration should add to the site while preserving approved functionality. Ask for clarification when a requirement is unclear. Present materially different options for approval before implementing one. Stop and ask if a request conflicts with an earlier approval. Preserve the institutional email as the primary contact and keep telephone and fax numbers out of the website.

## Stage B1 shared layout

The desktop header and workspace use the same sidebar width. The navigation starts at the main panel’s leading edge, and the approved tablet and mobile Menu uses the same links. The homepage formats the configured research interests as a dot-separated line, while the sidebar reads the same list as a sentence. A secondary page can optionally set an `intro` in its front matter for a concise introduction beneath the shared title accent.

## Stage B2 individual page previews

Stage B2 uses the existing academic layout and adds page-scoped styles through `academic_page: true` in front matter. Entries, related links, and project-detail sections use reusable includes. Publication filters operate on the existing bibliography rendered by Jekyll, so all records remain readable without JavaScript. Preview routes are directly reviewable. The shared navigation is maintained in `_data/navigation.yml`.

## Search metadata and Search Console

- The shared layout uses each page’s `description` when present and falls back to its existing `intro` or the site description. Set `seo_title` only when the search title needs to differ from the visible heading. Canonical and social URLs use the production site URL in `_config.yml`.
- Update academic identity and profile links in `_config.yml`. Structured publication and project records use the existing data files. The production sitemap lists indexable HTML pages. Development builds emit `noindex` and disallow crawling. To omit a page from both indexing and the production sitemap, set `noindex: true`.
- After deployment approval, add `https://fazelk.github.io/` as a **URL prefix** property in [Google Search Console](https://search.google.com/search-console/).
- Choose **HTML tag** verification. Copy only the tag’s `content` value into `google_site_verification` in `_config.yml`. Deploy the approved build, then select **Verify**. Keep the verification value in place.
- Confirm that `https://fazelk.github.io/sitemap.xml` opens publicly. In Search Console, select **Sitemaps** and submit `sitemap.xml`. Use **URL Inspection** to check the homepage and other priority pages. [Ownership verification](https://support.google.com/webmasters/answer/9008080) · [Sitemap submission](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

## Google Analytics 4

Stage 13 uses the **Academic Website** web stream with measurement ID `G-22H6ZH03MK`. The site loads the direct Google tag only on the public origin after a visitor opts in. The stream owner confirmed Enhanced measurement is off, email redaction is on, and Google signals is off. The `analytics.enabled` setting in `_config.yml` controls activation.

1. In Google Analytics, open **Admin → Data streams → Academic Website**. Confirm the website URL and measurement ID, and turn **Enhanced measurement** off. This prevents automatic site search, form, outbound click, and history-change events. The site sends its own page-view event.
2. In the same stream, open **Redact data**. Enable email redaction and add any sensitive query parameter names known to the property. The site skips URLs with queries or fragments and supplies the canonical page URL and an empty referrer.
3. In **Admin → Data collection**, confirm Google signals is off. Keep Google Ads destinations and personalized advertising off for this stream.
4. To verify collection on the live site, open **Privacy & analytics**, select **Allow analytics**, and load another clean page URL. Verify a `page_view` in **Reports → Realtime**. Record the result before marking Stage 13 complete.

[Enhanced measurement](https://support.google.com/analytics/answer/9216061) · [Data redaction](https://support.google.com/analytics/answer/13544947) · [Realtime](https://support.google.com/analytics/answer/9271392)

## Our Development Roadmap

| Stage | Status |
| --- | --- |
| 1.2 — Research page visual integration | Complete. All five approved research illustrations are integrated. |
| 2 — Homepage refinement | Complete. Education and appointments share a left-aligned date column. |
| 2.1 — Recent Highlights refinement | Complete. The two lower frames align and use matching rose-gray headings. |
| 2.2 — Academic introduction | Complete. The homepage uses the approved two-tone academic introduction. |
| 3 — Projects page visual refinement | Complete. The approved Codify and Mathside visuals are optimized inline images. |
| 3.1 — Page consistency and academic typography | Implemented locally. Internal pages share a two-tone header and typography, Publications filters use the approved palette, and the homepage and sidebar names use serif small caps. Visual approval is pending before Stage 4. |
| 3.2 — Premium academic design and mobile refinement | Implemented locally. Navigation uses soft ivory, the mobile header displays the profile photo, and headings and academic labels use consistent uppercase typography. Visual approval is pending before Stage 4. |
| 4 — AI Tutors & Intelligent Tutoring Systems | Approved. The page connects pedagogical methods, authentic tutor captures, evaluation questions, and related publications. |
| 5 — NLP Group & Research | Implemented locally. The page traces the group’s NLP foundations and current directions, with documented projects, collaborations, and related publications. Visual approval is pending before Stage 6. |
| 5.1 — Unified academic section frames | Implemented locally. Internal pages use shared ivory frames for major sections with rose-gray heading bands. Visual approval is pending before Stage 6. |
| 7 — Teaching | Implemented locally. The course history follows the original teaching archive, with verified course descriptions, documented teaching innovation, and resources in separate frames. |
| 8 — Remaining academic pages | Included in the Stage 10 release. About and Contact, Academic Leadership, Grants & Awards, Professional Service, CV, Publications, News, and Resources were reviewed. Verified historical material and resource links were restored within the existing section frames. |
| 9 — Final content and quality review | Completed locally. The audit checked academic records, responsive layouts, accessibility basics, navigation, publication controls, and link availability. Included in the Stage 10 release. |
| 10 — Final deployment | Deployed November 29, 2026. GitHub Actions build and deployment passed, and the public site was verified at desktop, tablet, and mobile widths. |
| 11 — SEO & academic discoverability | Deployed in Stage 12. Canonical URLs, page and social metadata, academic structured data, sitemap, and crawler rules are live. |
| 12 — Google Search Console verification | Deployed November 29, 2026. The live homepage verification tag, sitemap, and robots file were confirmed. Search Console property verification and sitemap submission remain pending. |
| Website-wide navigation QR code | Complete. Deployed November 30, 2026 from website commit `49da58ca40ceec9a10c7f7cfb1ab0b008ae2c306`. The live QR was verified on desktop, tablet, and mobile and decodes to the permanent homepage. [Successful GitHub Actions deployment](https://github.com/fazelk/fazelk.github.io/actions/runs/46435458051). |
| 13 — Google Analytics 4 | Integration deployed November 30, 2026 in website commit `2a2260d`. Production activation succeeded on November 30, 2026 in website commit `2684817`. Google accepted a consented homepage page view. Realtime dashboard verification remains pending. [Activation deployment](https://github.com/fazelk/fazelk.github.io/actions/runs/46442140203). [Successful GitHub Actions deployment](https://github.com/fazelk/fazelk.github.io/actions/runs/46439150259). |

GitHub Pages deployed successfully from `master`. The approved website release is commit `655dba80bccb26157aff6d7c3be6dbfc19336f99`. The live pages and updated assets were verified against the production build. [GitHub Actions deployment](https://github.com/fazelk/fazelk.github.io/actions/runs/46221078772).

The November 29, 2026 release deployed website commit `f1332f9c12ff42ab49a3c2a98858ec3a01d3538c` from `master`. [GitHub Actions deployment succeeded](https://github.com/fazelk/fazelk.github.io/actions/runs/46271039583). [Public website](https://fazelk.github.io/).

The Stage 12 release published website commit `c4663469159abc8a3f137460bb479ec286990513` from `master` on November 29, 2026. [GitHub Actions deployment succeeded](https://github.com/fazelk/fazelk.github.io/actions/runs/46274088787).
