# InCloud Digital & Data — React rebuild

A React.js recreation of **https://incloud-data.com/**, built from the public
website only (no WordPress backend needed). Same pages, URLs, text, images,
colours, fonts and interactions as the live WordPress "Ark" theme site.

## Requirements

- Node.js 20 or newer (`node -v`)
- Internet access the first time you run it (to download the images from the live site)

## Run it locally

```bash
npm install
npm run dev          # http://localhost:5173
```

`npm run dev` and `npm run build` first run `npm run fetch-assets`, which
downloads every image, PDF and font from the live site into `public/`.
Files already downloaded are skipped, so later runs work offline.

Build for production:

```bash
npm run build        # output in dist/
npm run preview      # check the production build at http://localhost:4173
```

## Pages and URLs (same as WordPress)

| Path              | Page                          | Page title                                |
| ----------------- | ----------------------------- | ----------------------------------------- |
| `/`               | About us (home)               | InCloud Digital & Data                    |
| `/group/`         | About the Group               | Group - InCloud Digital & Data            |
| `/services/`      | Services                      | Services - InCloud Digital & Data         |
| `/products/`      | Products                      | Products - InCloud Digital & Data         |
| `/contact-us-2/`  | Contact us                    | Contact us - InCloud Digital & Data       |
| `/our-partners/`  | Our Partners (slider)         | Our Partners - InCloud Digital & Data     |
| `/partner-portal/`| Partner Portal                | Partner Portal - InCloud Digital & Data   |

Product brochures keep their URLs too: `/Products/RECORD.pdf`, `BOARD.pdf`,
`ACD.pdf`, `SUPERVISOR.pdf`, `ARMS.pdf`, `CAM.pdf`, `Migrate-Presentation.pdf`.

## Project structure

```
src/
  data/site.js          all text content, navigation, contact details
  data/assets.json      every asset: local path + live URL (used by the downloader)
  components/           reusable building blocks
    Header.jsx            sticky header, hover dropdown, mobile menu
    Hero.jsx              page banner + AnimatedHeadline.jsx (typing effect)
    SectionHeading.jsx    centred section titles
    IconBox.jsx           image + title + text card
    CompanyRow.jsx        Group page company block
    ContactSplit.jsx      "What you are interested in?" form + contact details
    ContactForm.jsx       validated form with success / error alerts
    PartnerSlider.jsx     full-screen fading carousel (autoplay, swipe, arrow keys)
    Footer.jsx, BackToTop.jsx, Button.jsx, Img.jsx, Background.jsx, Seo.jsx
  pages/                one file per page
  styles/               base (tokens, grid), layout, components, pages
scripts/fetch-assets.mjs  downloads all assets into public/
public/assets/images/{logos,backgrounds,partners,features,companies,services,products}
public/assets/fonts/droid-serif
public/Products/*.pdf
reference/original-css/  the original theme CSS, for reference only
```

To change text, edit `src/data/site.js`. To change colours or fonts, edit the
variables at the top of `src/styles/base.css`.

## Contact forms

WordPress sent the forms by email through its own backend, which is gone.
Two options, set in a `.env` file (copy `.env.example`):

- `VITE_FORM_ENDPOINT=https://formspree.io/f/xxxx` (or Getform, Web3Forms, your
  own API): the forms POST the fields there as JSON and show the original
  "You've successfully sent your message" box.
- Leave it empty: submitting opens the visitor's email app with a message to
  enquiries@incloud-data.com, using the same template WordPress used.

## Deploying

The app uses clean URLs, so the server must send `index.html` for unknown paths.
Ready-made config is included for Netlify (`public/_redirects`), Vercel
(`vercel.json`) and Apache/cPanel (`public/.htaccess`). Upload the `dist/`
folder for static hosting.

SEO note: like any single-page app, the page content is rendered by JavaScript.
Google indexes this fine; if you want fully pre-rendered HTML for every route,
add a prerender step (for example `vite-react-ssg`) before going live.

## Images that load from the live site

`Img` and `Background` try the local copy first and fall back to the live URL,
so nothing breaks if a download failed. Set `VITE_REMOTE_ASSETS=true` to always
use the live URLs. See `ASSETS.md` for the full list and any files that could
not be retrieved.
