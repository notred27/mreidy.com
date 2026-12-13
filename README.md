# mreidy.com

The source for [mreidy.com](https://www.mreidy.com), Michael Reidy's portfolio: software projects, games, research papers and work experience.

Built with React 18, React Router 7 and Vite, styled with plain CSS, and deployed on AWS Amplify.

## Getting started

Needs Node 20.19 or newer (`.nvmrc` uses 22).

```sh
git clone https://github.com/notred27/mreidy.com.git
cd mreidy.com
npm install
npm start
```

| Command | What it does |
| --- | --- |
| `npm start` | Runs the development server on http://localhost:3000 |
| `npm run build` | Builds the site into `build/` |
| `npm run preview` | Serves that build locally |

There are no tests or linter.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/experience` | Experience |
| `/projects`, `/projects/:slug` | Project list and project pages |
| `/papers`, `/papers/:slug` | Publications and paper pages |
| `/contact` | Contact form and profile links |

## Layout of the code

```
src/
  index.jsx     entry point and routes
  index.css     colour, type and layout tokens, one theme per page
  App.css       shared classes
  components/   layout, navigation and shared pieces
  pages/        one folder per page, with its CSS
  assets/       images, clips, icons and the resume
public/         copied into the build as is
```

## Editing content

- **Projects:** add an entry to `src/pages/projects/ProjectData.js`, including a one-line `summary`. It gets its own page at `/projects/<path>`. Featured projects are chosen in `projectList.js`.
- **Papers:** add an entry to `src/pages/papers/data.js`. A paper gets its own page if it has a description or a case study.
- **Sitemap:** `public/sitemap.xml` is written by hand, so add new pages to it.

## Contact form

The form on `/contact` posts straight to [Formspree](https://formspree.io) from the browser. There is no backend. To run a copy of this site, change the endpoint in `src/pages/contact/Contact.jsx` to your own.

## Deployment

AWS Amplify builds the site using `amplify.yml`: Node 22, `npm ci`, `npm run build`, then serves `build/`.
