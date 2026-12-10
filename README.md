# Portfolio Maker

A simple web app where anyone enters their details and gets a portfolio
website. Fill in the multi-step form, watch the live preview update, then
download your portfolio as a single HTML file.

No backend, no database — everything stays in your browser (localStorage).

## Features

- **Multi-step form** — Personal Info, Skills, Projects, Experience,
  Education, Certifications, Blog/Notes. Add and remove items with buttons.
- **Live preview** — the portfolio updates as you type. Two themes:
  Dark Navy/Teal and Light.
- **Project detail view** — click a project in the preview to see its full
  description, tech list and links, with a Back button.
- **Resume upload** — upload your resume PDF and download it back.
- **Export** — "Download Portfolio" saves your portfolio as one standalone
  HTML file (works in any browser, no server needed).
- **Save / Load sample** — "Save" keeps your data in localStorage and loads
  it back next time. "Load Sample Data" fills in an example portfolio.
- **Visit counter** — the footer shows how many times you have used the app.
- **NEW in v2 — any field, any link**: the old fixed GitHub/LinkedIn boxes
  are gone. Add as many links as you want — LinkedIn, GitHub, Instagram,
  Snapchat, X, Facebook, YouTube, TikTok, your website, or anything else.
  Skill categories are also free text now, so a designer, writer or video
  editor can use their own categories, not just Frontend/Backend.
- **NEW in v2 — photo and banner upload**: upload your profile photo from
  your computer (it is shrunk automatically so it saves safely) or paste a
  link. Add a wide banner image for the top of the portfolio — the photo
  sits big (160px) on top of the banner in the hero, and links show as
  buttons under your name.
- **Any field, no fixed list**: there are no field presets on purpose. A
  developer, teacher, doctor, chef, designer — anyone types their own
  field and title, then enters their own skills with their own categories.
  Nothing is limited to a few fields.
- **5 themes**: Dark Navy/Teal, Light, Dark Green, Dark Purple,
  Dark Orange. A theme is just a set of colours: the theme id picks one row
  from a colour table in `styles.css` (preview) and `ExportHtml.js`
  (export). Layout never changes, only colours do.

## How to run

```bash
npm install
npm run dev
```

Then open the address shown in the terminal (usually
http://localhost:5173).

## Build for production

```bash
npm run build
```

This creates a `dist/` folder with the finished site. Preview it with:

```bash
npm run preview
```

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and click **Add New → Project**.
3. Import the repository.
4. Vercel detects Vite automatically — leave the defaults and click
   **Deploy**. No extra settings or environment variables are needed.

## Project structure

```
src/
  main.jsx              Entry point, renders the App
  App.jsx               Main app: state, toolbar, steps, save/export
  data.js               Empty form data + sample data + step names
  styles.css            Styles for the maker app and the preview
  components/
    FormSteps.jsx       All seven form steps
    Preview.jsx         Live portfolio preview + project detail view
    ExportHtml.js       Builds the standalone HTML file for export
```

## How it works (for beginners)

- All form data lives in one object in `App.jsx` (React `useState`).
- `FormSteps.jsx` edits that object; `Preview.jsx` reads it and shows it.
- `ExportHtml.js` builds the same portfolio as a plain HTML string with
  simple string building — no libraries.
- `localStorage` keeps your data between visits. The visit counter is a
  simple number stored in localStorage too.
