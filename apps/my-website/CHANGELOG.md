# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

> Entries from June 2025 onwards were filled in with AI on 2026-12-29 and 2026-12-30, using merged pull requests, commits and ADRs. In the July 2025 section, the lines in bold and "Technical Improvements" are older. They are grouped by the month a change reached `main` (Taiwan time), newest first. Reasons are only given where there is a record of them.

## 2026-12

### Added

- Privacy policy and terms pages, linked from the footer (#184)
- Usage limits for AI Dictionary and AI Analyzer, and a 24-hour cache for dictionary lookups (#185)
- A 60-second limit on AI Chat answers, and a check that chat requests come from this site (#187)
- Standard browser security headers. The CSP only sets `frame-ancestors`, because restricting scripts would turn the static pages into dynamic ones (#188)
- Topic tags on every blog post, and complete descriptions where the import had cut them off (#139)
- A manual check that runs AI Dictionary against the real models before switching, plus stricter etymology validation (#173)
- A Search Console reference page in the docs (#148)

### Changed

- AI models: Gemini 3.5 Flash-Lite is the AI Chat default, Gemini 4 Hydrogen joins the menu, and each visitor gets 30 messages a day, because all visitors share one free quota (#191)
- Next.js 16.5.3, which clears every audit finding rated moderate or higher (#186)
- AI Dictionary and AI Analyzer also moved to Gemini 3.5 Flash-Lite, and the dictionary tries the next model when one takes longer than 30 seconds (#191)
- Time Tracker is no longer listed in the navigation, the 404 page or the sitemap (#159)
- Resume pages, portrait and PDFs refreshed. The articles section now links to the blog on this site instead of Medium (#139, #159, #171, #190, #195)
- The about page covers working style and how this site came to be, and no longer repeats the resume (#176)
- Contact details, links, portrait and PDFs live in one `siteConfig.ts`, and a test fails if they are hard-coded elsewhere (#174)
- The AI Analyzer prompt is built on the server instead of in the browser (#189)
- `/projects` redirects to the projects section on the homepage, because the page was only a placeholder (#164)
- Pushes to `main` are blocked by a git hook, so every change goes through a pull request (#178)
- Pull requests have a template, `area:*` labels and a fixed five-line description, to settle what every description should say (#180, #193)
- Blog posts no longer count towards GitHub's language statistics (#183)

### Fixed

- Seven pages were missing canonical URLs. The `www` redirect is now set in Vercel and documented (#141)
- Screen readers can read the date and time fields in Time Tracker, and pale grey text is darker across the site (#177)
- On phones, pages no longer scroll sideways. The menu is a real button that works with a keyboard, and the Contact link works on every page (#159)
- Animations respect the reduced-motion setting (#159)
- A blog post whose title differed from the original on Medium (#146)
- Prettier no longer reformats the converter's test fixtures, which would have changed what the tests check (#143)

### Removed

- Mistral models and Gemini 3.7 Flash from AI Chat. Codestral went first, ahead of its shutdown on 2026-12-31. The others no longer answered when tested on the live site (#169, #191)
- Shadcn UI from the listed tech stack, because the site does not use it (#190)

## 2026-11

### Added

- Self-hosted blog at `/blog`, built with Velite and MDX instead of loading posts from Medium. See [ADR 007](../../docs/adr/007-self-hosted-blog.md) (#118, #125, #133)
- 248 Medium posts converted to MDX, using a converter kept in `scripts/medium-to-mdx` (#126)
- Syntax highlighting, copy buttons, a table of contents and previous/next links on blog posts (#125)
- `sitemap.xml`, `robots.txt` and structured data for articles (#118)
- `.env.example` for local setup (#128)

### Changed

- The old Medium list moved to `/medium-blog` (#118)
- Builds no longer fetch articles from Medium (#133)

### Fixed

- The blog list is rendered on the server, because it stayed blank until JavaScript loaded (#132)

### Removed

- Outdated AI tool configs that duplicated or overrode `AGENTS.md`, and unused shared code (#129)

## 2026-08

### Added

- Separate Chinese and English resume PDFs. Both versions used to download the Chinese file, and both now hold the 2026 resume (#107, #109)
- A script that checks links between docs (#112)

### Changed

- Decided to self-host the blog with MDX and Velite, after looking into Sanity first. See [ADR 007](../../docs/adr/007-self-hosted-blog.md) (#112)
- Homepage title, introduction and SEO metadata rewritten (#99)
- AI Chat model list replaced after testing, because several older models were no longer available (#102)
- Resume pages gained an achievement about end-to-end feature work (#100), and the years of experience were updated (#105)

### Fixed

- Pages and docs that still said Next.js 15 (#105)
- 22 broken links in the docs, and two ADRs that shared the number 004. The Expo one is now [ADR 006](../../docs/adr/006-expo-mobile-app.md) (#112)

## 2026-07

### Added

- English resume as the homepage, with the Chinese version at `/resume-zh` (#93)
- AI Dictionary tries the next Gemini model when one fails or returns an invalid answer (#90)

### Changed

- AI Dictionary only shows parts of speech for English words, and checks each etymology against the word that was looked up (#95)

## 2026-01

### Added

- AI Chat with streaming answers, several model providers and per-visitor limits. See [ADR 005](../../docs/adr/005-vercel-ai-sdk.md) (#70)
- Markdown and syntax highlighting in AI Chat answers (#76)
- Environment variables are checked at build time (#70)
- A visible search button for AI Dictionary on mobile (#85)

### Changed

- Homepage resume, skills and projects reorganised (#83)
- Shared packages no longer depend on Next.js, so they are not tied to one framework (#65)
- Accessibility labels for AI Chat, with its text and constants in one place (#77)

## 2025-12

### Added

- Design notes for a rental finder. See [ADR 004](../../docs/adr/004-rental-finder-feature.md) (#61)

### Changed

- Upgraded to Next.js 16 and React 19.2.3, to fix known security issues (#61)

### Fixed

- The Blog and AI Dictionary pages were rendered on request for a while, to work around a static generation problem in React 19.2.3 (#61)
- "No QueryClient set" errors, by using one React and React Query version across the monorepo (#61)

## 2025-11

### Added

- One `AGENTS.md` for all AI tools. See [ADR 002](../../docs/adr/002-agents-md-adoption.md) (#47)
- Structured logging with Pino, and P0 to P3 issue priorities (#48)
- Commit checks for message format, size, types and lint. See [ADR 003](../../docs/adr/003-git-hooks-optimization.md) (#51)

### Changed

- The October dependency upgrade went back in, with React Query 5.84.1, which fixes a bug that blocked static generation. See [ADR 001](../../docs/adr/001-react-query-ssg-pattern.md) (#45)
- Docs reorganised with the Diataxis framework (#52)
- Decided to develop the full AI Dictionary in its own repo and keep a demo version on this site (#55)

### Removed

- Old Qwen and Warp config files, replaced by `AGENTS.md`

## 2025-10

### Added

- CodeQL security scanning (#17)

### Changed

- Blog, AI Dictionary, AI Analyzer and shared code split into packages (#29)
- AI Dictionary moved from Gemini 2.5 Flash to the stable 2.5 Flash-Lite, and no longer uses a preview model (#22)
- The blog page loads its first posts on the server and is built as a static page (#42)
- A large dependency upgrade was merged and then reverted on the same day, because static generation of the React Query pages failed with it (#39, #41)

### Fixed

- Time Tracker accepts entries without an activity type (#29)

## 2025-08

### Changed

- Moved to a Turborepo monorepo (#18, #20)
- Time Tracker split into smaller components (#16)

### Fixed

- Time Tracker search covers all records, not only the ones shown on screen

## 2025-07

### Added

- About page, and a highlight for the current page in the navigation
- AI Dictionary, with a disclaimer, a button to regenerate an answer and a donation dialog
- AI Analyzer, first released as a prompt generator
- SEO metadata and structured data
- Time Tracker, using Taiwan time (#14)
- Listening activity types and a setting for the first day of the week in Time Tracker
- **Time Tracker Weekly Statistics** - New dedicated Weekly Stats tab with card-based layout showing time distribution by activity type
- **Tracking Start Date Display** - Added tracking start time information in statistics summary (shows date of first record)
- **Improved Statistics Cards** - Enhanced visual design for statistics display with better spacing and organization

### Changed

- Code reorganised by feature
- Weeks in Time Tracker start on Thursday by default (#15)
- **Simplified Statistics Interface** - Removed daily average calculations to focus on weekly and total statistics
- **Tab Structure Reorganization** - Renamed "Detailed" statistics to "All Stats" for better clarity
- **Weekly Statistics Layout** - Migrated from list format to card-based display for better visual hierarchy

### Removed

- Placeholder reading times on articles
- **Daily Average Utilities** - Removed unused daily average calculation functions and related display logic
- **Redundant Statistical Displays** - Cleaned up redundant daily average displays from statistics interface

### Technical Improvements

- Consistent commit message formatting following conventional commits standard
- Modular component architecture with separated concerns
- Enhanced TypeScript type safety for statistics calculations
- Better error handling and empty state management

## 2025-06

### Added

- First version of the site: a homepage with work experience, projects, skills, education and contact details
- An articles section with posts from Medium, kept up to date by scripts
- `/blog`, which listed Medium posts and loaded more on scroll
- Vercel Analytics and Speed Insights
- Prettier, ESLint, Husky and lint-staged
