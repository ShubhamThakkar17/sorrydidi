# Didi, ek minute? 🥺

A small apology website for Didi: one page with 7 screens, illustrated with original chibi characters drawn as SVG (no photos).

Envelope → verse → "mera sorry padhogi?" (the No button runs away) → passcode lock (21) → 21 flips to 12 → the letter → "Toh… maaf kiya?" → hug, confetti and a WhatsApp button.

## Run it

```bash
npm install
```

```bash
npm run dev
```

Open the URL it prints (usually http://localhost:5173). To check on your phone, run `npm run dev -- --host` and open the "Network" URL on a phone connected to the same Wi‑Fi.

```bash
npm run build
```

This writes the static site to `dist/`. Run `npm run preview` to serve that build locally.

## Edit the words: `content.json`

All on-screen text is in `content.json` at the project root. Edit it and save. The dev server reloads by itself; for the live site, redeploy.

| Key | What it is |
|---|---|
| `sisterName` | Replaces `{sisterName}` anywhere in the `ui` strings |
| `verse` | Screen 1 poem. Use `\n` for a new line. Paste your lyric lines here |
| `noLines` | Bubble lines on each No dodge. The **last** line shows when No disappears (after 7 dodges) |
| `lock.*` | Passcode title, hint, answer (`"21"`) and the cheeky wrong-answer replies |
| `unlock` | The 21 → 12 "Ek Do!" text |
| `letter` | Your letter, shown **exactly** as written |
| `stillAngryLines` | Shown when she taps "Abhi bhi gussa hu" |
| `forgiven` | Text after "Haan, maaf kiya" |
| `whatsappNumber` | **Put your number here**, country code without + (e.g. `919876543210`). While it is still `91XXXXXXXXXX`, the button opens WhatsApp's contact picker instead |
| `whatsappPrefill` | The message pre-typed for her |
| `ui.*` | Button labels, headings and other small bits of text |

Strings are JSON, so keep the quotes, use `\n` for line breaks, and write `\"` if you need a quote inside a string.

## Optional background music

Put a soft instrumental at **`public/assets/music.mp3`** (create the `assets` folder), then restart `npm run dev` or rebuild. It starts when she taps the envelope, loops quietly, and a 🔊 mute button appears in the top-right corner. Without the file, none of the music code is included.

## Deploy to Vercel (CLI)

```bash
npm i -g vercel
```

```bash
vercel login
```

From this folder, run the first deploy. Accept the defaults; it detects Vite, `npm run build` and `dist`:

```bash
vercel
```

Then publish to production:

```bash
vercel --prod
```

You get a URL like `https://didi-sorry.vercel.app`. Send her the **production** URL. Preview URLs (the long ones with random letters) may ask for a Vercel login.

### Use the subdomain `sorrydidi.shubham.social`

1. Add the domain to the project, either in the Vercel dashboard (Project → Settings → Domains → Add → `sorrydidi.shubham.social`) or with the CLI (use the project name Vercel showed on the first deploy):

   ```bash
   vercel domains add sorrydidi.shubham.social didi-sorry
   ```
2. Go to wherever `shubham.social`'s DNS is managed (your registrar or Cloudflare) and add:

   | Type | Name | Value |
   |---|---|---|
   | CNAME | `sorrydidi` | `cname.vercel-dns.com` |

   (If Cloudflare: set the record to **DNS only**, the grey cloud.) If the domain's nameservers already point to Vercel, this step happens automatically.
3. Wait until the domain shows as valid in Vercel (usually a few minutes; HTTPS is automatic). Then redeploy so the link preview image uses the new domain:

   ```bash
   vercel --prod
   ```

The WhatsApp preview image (`og:image`) needs an absolute URL. The build fills it in from Vercel's production domain automatically. To force a specific domain, set an env var and redeploy:

```bash
vercel env add SITE_URL production
```

(enter `https://sorrydidi.shubham.social`).

WhatsApp caches link previews. If you shared the link before the image was right, test with a slightly different URL (e.g. add `?v=2`).

## Privacy

- `noindex, nofollow` is set both as a meta tag and as an `X-Robots-Tag` header (`vercel.json`), so search engines won't list it.
- The passcode is just for fun, not real security; anyone with the link can read the letter. Keep the link private.

## Files

```
content.json          all the words
index.html            page shell + meta/OG tags
src/main.js           the 7-screen flow (runaway No, passcode, letter, hug)
src/characters.js     Chhotu & Didi SVG poses, padlock, doodles
src/typewriter.js     emoji-safe typing effect
src/fx.js             confetti, floating hearts, poof
src/style.css         all styling (mobile-first)
public/og.jpg         link preview image; regenerate with `npm run og` (needs Playwright)
vercel.json           Vercel build + noindex header
```

Reduced motion: if her phone has "Reduce Motion" on, the flow is the same but the wiggles, idle loops and big confetti are toned down.
