# Adasa (عدسة) — Arabic photography blog

عدسة (Adasa, "lens") is an Arabic right-to-left front end for a photography magazine: a home page with featured articles and category paths, a searchable blog index, full article pages, and About, Privacy, Terms and 404 pages.

It is a client-side React app. All content is demo data stored in the repo, with no backend, API or authentication.

## Highlights

- Home page with a hero, three featured articles, category cards with article counts and the latest articles
- Blog index at `/blog`: instant search across title, excerpt, content, category and tags, category filters kept in the URL (`?category=...`), pagination at 6 articles per page, a grid/list switch, and an empty state with a reset button
- Article page at `/blog/:slug`: breadcrumb, author and date, a table of contents built from the article's headings, tags, a share row and related articles from the same category
- Custom 404 for unknown routes and unknown article slugs
- Responsive RTL layout, dark theme with orange accents, Tajawal font, skip link to the content, a document title per page, and a collapsible mobile menu

## Built With

- React 19, function components and hooks only
- Vite
- Tailwind CSS v4
- React Router 7
- JavaScript (JSX), no TypeScript
- Font Awesome icons plus local SVG icons
- oxlint for linting

## Run Locally

```bash
git clone https://github.com/omarmustafa62/Adasa.git
cd Adasa
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

- `npm run build` builds the production bundle into `dist/`
- `npm run preview` serves that build locally
- `npm run lint` runs oxlint

No environment variables, API keys or accounts are needed.

## Project Structure

```text
src/
├─ App.jsx                  # routes and page shell
├─ index.css                # Tailwind import and base styles
├─ Pages/
│  ├─ Home/                 # hero, featured articles, categories, latest
│  ├─ Blog/                 # search, category filter, pagination, grid/list
│  ├─ BlogDetails/          # single article, table of contents, related posts
│  ├─ About/  Privacy/  Terms/  NotFound/
├─ components/              # Navbar, Hero, ArticleCard, SectionHeader, Footer, Icon, BrandMark
├─ data/
│  ├─ posts.json            # 28 articles, 5 categories, site info
│  └─ posts.js              # helpers: date and number formatting
└─ hooks/
   └─ usePageTitle.js       # sets the document title per page
```

## Content and data

Everything shown on the site comes from `src/data/posts.json`: 28 articles, 5 categories and the site info block. Adding an article means adding an object to that file; the blog index, category pages and related-article lists pick it up automatically.

Two things are worth knowing before clicking around:

- The newsletter forms on the home page and in the footer validate the email in the browser and confirm it on the page. There is no backend, so no address is stored or sent anywhere.
- Article images and author avatars are hosted on Unsplash, so they need an internet connection to load.

## Notes

- Originally built as the React assignment from the Route front-end diploma, the task before the social media app.
- There is no live demo yet; run it locally with the commands above.

Created by **Omar Mustafa**.
