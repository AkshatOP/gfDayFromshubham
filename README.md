# For Unnati Mishra 💖

A Girlfriend's Day surprise, from Shubham Mishra. Eight scenes, no build step,
no dependencies — just open it.

## Run it

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

(Opening `index.html` directly via `file://` also works.)

## The eight scenes

| # | Scene | Interaction |
|---|-------|-------------|
| 1 | Best Girlfriend Award | Continue |
| 2 | A few reasons, out of a thousand | Cards slide in one by one |
| 3 | The love jar | Tap **Open the Jar** — the notes pop in |
| 4 | Our song | Tap the record to open it on YouTube |
| 5 | A letter from my heart | Tap the envelope — it types itself out |
| 6 | Our beautiful memories | Swipe / drag the photo stack |
| 7 | Kisses | Tap anywhere to scatter kiss marks |
| 8 | Closing | Replay from the start |

Arrow keys also move between scenes.

## Making it yours

Everything editable lives in **`config.js`** — names, the reasons, the jar notes,
the letter, the song link, the closing line. Edit, save, refresh.

**Photos** — four are already wired into `galleryPhotos`. Add or swap any time;
spaces and brackets in filenames are handled. The last entry sits on top of the pile.

**Background music** — one thing is still missing: the audio file.

Put your copy of the song at **`music/fell-in-love.mp3`** and it plays on loop,
fading in on the first tap. Any format works (`.m4a`, `.ogg`, `.wav`) — just
match the name in `musicFile`.

Until that file exists the button reads **NO TRACK** and stays quiet; nothing
else changes. Browsers block autoplay until the first gesture, so the song
begins the moment Unnati taps anywhere.

## Deploying

It's four static files. Drag the folder onto Netlify Drop, or push to GitHub
Pages / Cloudflare Pages — no configuration needed.

## Notes

Written from scratch: the artwork is hand-drawn SVG, the motion is CSS plus the
Web Animations API. Fonts are Great Vibes, Lora, Dancing Script and Quicksand
from Google Fonts. Nothing else is loaded except the YouTube thumbnail for the
song card.
