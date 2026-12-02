# Club Alpha Voyage Ghana: website

A static website (HTML, CSS and JavaScript, no server code), so it can be hosted almost anywhere for free or very cheaply.

## Before you go live (5 minutes)

Open `js/config.js` and replace the placeholders:

| Setting | What to put |
| --- | --- |
| `whatsapp` | Your WhatsApp Business number, digits only with country code, e.g. `233241234567` |
| `phoneDisplay` | The same number as visitors should see it, e.g. `+233 24 123 4567` |
| `email` | Your booking email address |
| `address`, `hours` | Your office location and opening hours |
| `social` | Links to your Instagram, Facebook, TikTok, X (leave `""` to hide) |

Also review:
- **`js/data.js`**: tours, stays, destinations, events, guides and FAQs. Add, remove or edit entries and the site updates itself. At the bottom, `estimator` holds the rough USD rates used by the Trip Cost Estimator. Set them to your own typical prices.
- **Policies** (Booking & Cancellation, Terms, Privacy): the text is near the end of `js/app.js` under `POLICIES`. Have it checked against how you actually operate.

## How bookings reach you

Every form (tour request, airport pickup, car rental, flights, visa, group travel, Plan My Trip, contact, partner application) builds a neat message. The visitor then sends it to you **on WhatsApp** or **by email** with one tap. Nothing is charged online. You reply with a quote, as in the "free quote → confirm → pay" process described on the site.

Visitors' saved items (♥), trip basket and past requests are stored in their own browser.

## Photos

Photos are free-to-use images from Unsplash (unsplash.com/license), loaded from Unsplash's servers. To use your own photos, put them in an `img/` folder and change the `img` value in `js/data.js` to the file path, e.g. `img: "img/kakum-tour.jpg"`.

## Putting it online

Upload the whole `clubalpha-voyage-website` folder to any static host, for example:
- **Netlify** or **Cloudflare Pages**: drag and drop the folder, then connect your domain.
- **Your existing web host (cPanel)**: upload the folder's contents into `public_html`.

## Previewing on your computer

Double-clicking `index.html` works. For a closer match to the live site, run a local server from this folder, e.g. `npx serve .`
