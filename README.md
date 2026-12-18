# QR & Share Kit

Free, static QR code tools that never expire — everything runs in your browser.

**Live:** https://come0100-jpg.github.io/qr-share-kit/

## Tools

1. **URL / Text QR** — type any link or text, live preview, foreground/background color, quiet zone and error-correction (L/M/Q/H) options, high-resolution PNG (≥1024 px) and SVG download.
2. **Wi-Fi QR** — SSID, password, security (WPA/WPA2/WPA3, WEP, None) and hidden-network flag → standard `WIFI:T:…;S:…;P:…;H:…;;` payload plus a printable mini card (PNG and SVG).
3. **vCard / Contact QR** — name, phone, email, company, job title, website → vCard 3.0 contact QR.
4. **UTM & Share Link Builder** — destination URL + `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` → finished link with a copy button and its QR code.

## Why these codes never expire

The QR pattern is a **static QR code**: all data lives inside the code itself. There is no shortener, no redirect service, no scan limit, no trial timer and no account. Generating a QR code makes zero network requests at runtime — the QR library (`vendor/qrcode-generator.js`, MIT, v1.4.4) is bundled in this repository, so the tools keep working offline. The only external request is the Google Analytics 4 tag (`G-DNGVSZ3SN9`) that counts page views.

## Features

- English / Korean toggle (default English, saved in `localStorage`)
- Light / dark theme toggle (follows system preference by default)
- 390 px mobile responsive layout
- Nothing you type is uploaded or sent — page views are counted with Google Analytics 4 (`G-DNGVSZ3SN9`); no other analytics or cookies
- `sitemap.xml` + `robots.txt` + Google Search Console verification meta tag

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure, SEO meta tags, JSON-LD |
| `style.css` | Themes, layout, responsive rules |
| `app.js` | QR rendering, payload builders (URL, Wi-Fi, vCard, UTM), PNG/SVG export, printable card, i18n |
| `vendor/qrcode-generator.js` | Bundled QR encoder (MIT) |
| `vendor/LICENSE-qrcode-generator.txt` | Library license notice |
| `sitemap.xml`, `robots.txt` | Search engine basics |
| `deploy-preview.png` | Screenshot of the live deployment |

## Affiliate disclosure

The gear cards link to AliExpress through affiliate links and the footer links to Gumroad products. Links use `rel="sponsored nofollow noopener"` and the page shows a disclosure: “As an AliExpress Affiliate, we earn from qualifying purchases at no extra cost to you.”

## Local development

No build step. Open `index.html` directly or serve the folder with any static file server.
