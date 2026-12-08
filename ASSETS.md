# Asset and site audit — incloud-data.com (December 2026)

## Pages found

7 public pages, all linked from the main menu: `/`, `/group/`, `/services/`,
`/products/`, `/contact-us-2/`, `/our-partners/`, `/partner-portal/`.
No blog, no other public posts.

## Assets (42 files, listed in `src/data/assets.json`)

| Folder | Files |
| --- | --- |
| `assets/images/logos` | incloud-logo3.png (header), incloud-logo-Footer-2.png (footer) |
| `assets/images/backgrounds` | page banners for Home, Group, Services, Products, Contact (also the contact-block background), Partner Portal |
| `assets/images/partners` | 8 full-screen partner slides: Vurella, Othrys, Alcatel, Nuvola, Ghost, MegaCom, Kinetic6, Patriot |
| `assets/images/features` | 4 "four key points" photos (Lahore, Dubai, Mask, Support) |
| `assets/images/companies` | Vurella, Ghost Digital, GD&D logos |
| `assets/images/services` | V&A, Alcatel-Lucent, Dentons logos |
| `assets/images/products` | vRECORD, vBOARD, vACD, vSupervisor, vARMS, vCAM, Mitigate Pro, Elephant, SPS logos |
| `Products/` | 7 product brochure PDFs (**not available**: the live site returns 404 for all of them, see below) |
| `assets/fonts/droid-serif` | Droid Serif (subtitles) |

## Typography and colours

- Body and headings: **Roboto** 300/400 (bundled locally through `@fontsource/roboto`).
- Banner subtitles and "General Information": **Droid Serif**, self-hosted by the
  downloader. Google has retired Droid Serif; if it cannot be downloaded,
  **Noto Serif** (its official successor, bundled) is used, which looks nearly identical.
- Brand blue `#419dd7`, heading/footer grey `#34343c`, body `#333`, light band `#f7f8fa`,
  contact page black `#141414`, banner overlays `rgba(56,54,115,.56)` / `rgba(52,52,60,.5)`.

## Icons

The theme used three icon fonts (Font Awesome 4, ET-Line, Simple Line Icons).
The rebuild uses the same icons from `react-icons` (Simple Line Icons and Font
Awesome sets). ET-Line is not packaged for React, so its map, printer and
envelope icons were replaced by the matching Simple Line Icons, which share the
same thin outline style.

## Things on the live site worth knowing

- **All 7 product brochure PDFs are missing on the live site** (`/Products/RECORD.pdf`,
  `BOARD.pdf`, `ACD.pdf`, `SUPERVISOR.pdf`, `ARMS.pdf`, `CAM.pdf`, `Migrate-Presentation.pdf`
  all return HTTP 404), so every "View More" on the Products page is already broken there.
  The links keep the same URLs; drop the original PDFs into `public/Products/` with those
  names and they will work.

- **14 images are served from `testdev.ghost-digital.com`**, a test server, not from
  incloud-data.com (footer logo, Group logos, Services logos, most Product logos).
  If that server goes down they break on the live site. The downloader keeps local
  copies, and falls back to the same path on incloud-data.com.
- **Email link bug:** the visible address is enquiries@incloud-data.com but on the live
  site its link opens `prothemes.net@gmail.com` (a leftover from the theme demo).
  The rebuild links to enquiries@incloud-data.com.
- The **footer social links** (Facebook, Twitter, Dribbble, Instagram) all point to `#`
  on the live site. Kept as is; add real URLs in `src/data/site.js`.
- **Risk Management Software → View More** has no link on the live site. Kept as a
  button with no action; add a URL or PDF in `src/data/site.js`.
- **Strategic Planning Software → View More** links to `https://incloud-data.com/DAC6`,
  a separate application, so it stays an external link.
- The **Contact us** page has an empty map block on the live site (not shown) and,
  like **Our Partners**, no footer. The rebuild matches that.
- No page has a meta description. The rebuild keeps the same titles, canonical
  URLs and `robots` tag; descriptions can be added per page through `<Seo description>`.
- Contact forms posted to WordPress (`admin-ajax.php`) and emailed
  enquiries@incloud-data.com. See README "Contact forms" for the replacement.
