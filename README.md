# Sujithra & Deepan — Wedding Invitation Website

Static site (HTML + CSS + JavaScript + GSAP). No build step — upload the folder as-is to Vercel, Netlify, GitHub Pages or any static host.

**Wedding:** Sunday, 24 January 2027 · Muhurtham 10:30 AM – 11:30 AM
**Venue:** Sree Pavithra Kalyanamandapam, Thrippalur, Alathur, Palakkad
**Reception:** Monday, 25 January 2027 · 4:00 PM – 8:00 PM · Vyapara Bhavan Auditorium, Nilambur

---

## Deploy to Vercel

1. Push this folder to a Git repository (or run `vercel` inside it).
2. Framework preset: **Other**. Build command: *(none)*. Output directory: *(leave empty / `.`)*.
3. `vercel.json` is included (security headers + sensible asset caching).

## Before you publish — 2 things to do

| # | What | Where |
|---|------|-------|
| 1 | **Set your real domain** in the share-preview tags (currently `https://sujithra-deepan.vercel.app/`) | `index.html` `<head>` + `js/config.js` → `siteUrl` |
| 2 | **Connect the RSVP form** to a Google Sheet (steps below) — optional | `js/config.js` → `rsvp.endpoint` |

Until step 2 is done, the RSVP form is clearly marked *"awaiting backend configuration"* and its submit button is disabled — it never pretends to accept a response. (The previous couple's RSVP endpoint has been removed.)

---

## Folder structure

```
index.html                  page structure (all sections)
vercel.json                 Vercel headers / caching
css/style.css               all styling
js/config.js                ← EDIT WEDDING DETAILS HERE
js/main.js                  intro video, music, countdowns, RSVP, animations
js/vendor/                  GSAP 3.12.5 + ScrollTrigger (local copies, no CDN needed)
assets/
  floral-watercolor-bg.jpg  site background
  og-image.jpg              WhatsApp / social preview, 1200×630
  video/opening-video.mp4   intro video (portrait 9:16, 720×1280, 10 s, no audio track)
  video/opening-poster.jpg  intro cover / fallback image (first frame of the video)
  art/                      couple pencil sketch, henna feet, terracotta artwork
  audio/sita-kalyanam_dqs967mG.mp3  background music
google-apps-script/rsvp.gs  RSVP backend for Google Sheets
```

---

## Editing wedding details

Open `js/config.js`. Names, dates, times, venues, map links, family details, both countdown targets, RSVP endpoint and music settings all live there. Text on the page is filled in from this file automatically. The bride's name is always listed first.

The countdowns use India time (`+05:30`), so they are correct for guests in any country:
- Ceremony: `wedding.countdownTarget` → `2027-01-24T10:30:00+05:30`
- Reception: `reception.countdownTarget` → `2027-01-25T16:00:00+05:30`

> **Share-preview tags are the one exception.** WhatsApp/Facebook read the `<meta property="og:…">` tags in `index.html` directly and don't run JavaScript. If you change the title, description or domain, edit the `<head>` of `index.html` too.

### Map links
- Wedding → `venue.mapUrl` (`maps.app.goo.gl/2swGpaMHqriiJAJNA`) — opens *Sree Pavithra Kalyana Mandapam*, Alathur.
- Reception → `reception.venue.mapUrl` (`share.google/bZ1jWWgxvtz8rqwLM`) — please tap it once on a phone to confirm it opens Vyapara Bhavan Auditorium, Nilambur.

Each link is also written in `index.html` as the no-JavaScript fallback; keep them in sync if you change one.

---

## Sections

1. Opening video + *Tap to Begin*
2. Hero
3. Our Beautiful Beginning (pencil sketch of the couple: `assets/art/couple-sketch.webp`)
4. The Wedding Ceremony (with countdown)
5. The Wedding Reception (same design, with its own countdown)
6. Our Families (from the invitation card)
7. Terracotta artwork
8. Sweet Memories (couple photo collage)
9. Wedding venue
10. RSVP & Wishes
11. Closing

## Showing the hidden sections

Two sections are hidden (wrapped in HTML comments in `index.html`) because the photos / content are not available yet:

| Section | Marker in `index.html` |
|---------|------------------------|
| Wedding Gallery | `<!-- 06 · WEDDING GALLERY — hidden for now` … `END WEDDING GALLERY -->` |
| Colour Code (dress code) | `<!-- 08 · COLOUR CODE` … `END COLOUR CODE -->` |

**Colour Code:** delete the first comment line and the `END … -->` line.
**Wedding Gallery:** delete those two lines, then inside it replace every `<!~~` with `<!--` and every `~~>` with `-->`.

The **Sweet Memories** collage is live (`assets/couple/our-moments.webp`, 3:4). Gallery photos are expected at `assets/couple/` (`groom.webp`, `bride.webp`, `couple-01.webp`, `couple-02.webp`, `couple-03.webp`) — add your own files with those names (1200–1600 px, WebP/JPG, under ~400 KB each). The venue card has no photo; the comment inside it explains how to add one at `assets/venue/venue.webp`.

---

## Connecting RSVP to Google Sheets

1. Create a new **Google Sheet** (e.g. "Wedding RSVPs").
2. In the sheet: **Extensions → Apps Script**.
3. Delete any sample code, paste the entire contents of `google-apps-script/rsvp.gs`, click **Save**.
4. Click **Deploy → New deployment** → gear icon → **Web app**:
   - *Execute as:* **Me**
   - *Who has access:* **Anyone**
   - Click **Deploy** and approve the permission prompts.
5. Copy the **Web app URL** (looks like `https://script.google.com/macros/s/…/exec`).
6. Paste it into `js/config.js`:
   ```js
   rsvp: {
     endpoint: 'https://script.google.com/macros/s/XXXXXXXX/exec',
     maxGuests: 10
   },
   ```
7. Re-upload the site and send a test RSVP. A new **RSVP** tab appears in the sheet with columns:
   Timestamp · Guest Name · Attendance · Number of Guests · Wishes.

The page shows "Thank you … your RSVP has been received" **only** after the script confirms the row was saved.

---

## Music

- File path: `assets/audio/sita-kalyanam_dqs967mG.mp3` (change in `js/config.js` → `music.src` if needed).
- Starts **from the beginning (0:00) the moment the visitor taps "Tap to Begin"** and keeps playing through the intro and the whole site. The intro video has no audio track, so the two never overlap.
- Fades in over 1 s to a background level of 45 %; the floating ♪ button (bottom-right) mutes/unmutes with a fade.
- The track (~3 min 39 s) loops **gently**: fade out → 1.5 s pause → fade back in. Set `loop: false` in `config.js` to play it once.
- Pauses automatically when the visitor switches apps/tabs, resumes when they return.
- Works on Android and iPhone (Web Audio is used for fades because iOS ignores media volume).

Only publish audio you have the right to use.

---

## Opening video

- `assets/video/opening-video.mp4` — the supplied invitation video (10 s, H.264, 720×1280, 30 fps, fast-start for mobile). It already contains the couple's names and date.
- `assets/video/opening-poster.jpg` is its first frame; it is the *Tap to Begin* backdrop.
- Portrait phones: fills the screen. Tablets/desktops: the full 9:16 frame is shown, centred over a blurred backdrop — no stretching.
- Plays once per visit after **Tap to Begin**; **Skip Intro** jumps straight in.
- To replace it: overwrite the MP4 (keep it portrait 9:16, ideally under 3 MB), export frame 1 as the poster, and bump the `?v=` number in `index.html` and `css/style.css` so browsers fetch the new files.

---

## WhatsApp preview

`assets/og-image.jpg` is 1200 × 630 px, built from the terracotta invitation artwork with the new names and date.

After deploying, check it at
[developers.facebook.com/tools/debug](https://developers.facebook.com/tools/debug/) (press *Scrape Again* to refresh). WhatsApp caches previews, so a link already shared may keep an old preview for a while — test with the URL plus `?v=3`.

---

## Changing the domain (quick find & replace)

```bash
grep -rl "sujithra-deepan.vercel.app" . | xargs sed -i 's#https://sujithra-deepan.vercel.app/#https://YOUR-DOMAIN/#g'
```

(Appears in `index.html` → canonical, og:url, og:image, og:image:secure_url, twitter:image — and `js/config.js` → `siteUrl`.)

---

## Testing locally

```bash
cd site-folder
python3 -m http.server 8000
# then visit http://localhost:8000
```

Respects the system "Reduce motion" setting. No horizontal scrolling at 360–1440 px widths.
