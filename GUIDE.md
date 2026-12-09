# Culfest "Find My Photos": Setup Guide

Students open the link, scan their face (front → left → right), and see every fest photo they appear in.
The face scan runs **only on their phone**. Nothing about anyone's face is uploaded or stored.

## What's in this folder
| File / folder | What it is |
|---|---|
| `index.html` | The **Find My Photos** page students open |
| `indexer.html` | The **Photo Indexer**: only you use it, on a laptop |
| `face-engine.js` | Face recognition code used by both pages |
| `config.js` | Settings: name, logo, back-link, match strictness |
| `models/` | The two face models (16 MB). Upload once |
| `images/fest-logo.png` | Logo |
| `photos/` | Where the indexed photos go (empty for now) |
| `.nojekyll` | Tells GitHub not to process files, which keeps publishing fast with thousands of photos |

---

## Part 1: Create the new repository (10 min)
1. On GitHub: **+ → New repository** → name it e.g. **`culfest-photos`** → **Public** → **Create repository**.
2. Click **uploading an existing file** → open the unzipped `culfest-photos` folder → select **everything inside it** (not the folder itself) and drag it in → **Commit changes**.
   - The two model files are 2.5 MB and 13 MB, which is fine for GitHub's upload (25 MB limit per file).
3. **`.nojekyll`** is hidden on most computers, so it may not get uploaded. Check whether it appears in the repo. If not: **Add file → Create new file** → name it `.nojekyll` (leave it empty) → **Commit**.
4. **Settings → Pages** → Source: **Deploy from a branch** → Branch **main**, folder **/ (root)** → **Save**.
5. After 1–2 minutes, the site is live at **`https://pixelgokhale.github.io/culfest-photos/`**.
   Until photos are indexed it says *"Photos are not uploaded yet. Check back after the fest!"*

## Part 2: Link it from the main fest website
In your **CULFEST-2026** repo, open `config.js` → ✏️ → set:
```js
  PHOTOS_URL: 'https://pixelgokhale.github.io/culfest-photos/',
```
→ **Commit**. The **📸 Find My Photos** link and section appear on the main site. Leave it `''` to hide them.
(Also upload the updated `index.html` for the main site, which reads this setting.)

---

## Part 3: After each fest day, add photos
You need a **laptop with Chrome or Edge**, and the free **GitHub Desktop** app. The photos folder will have hundreds of files, and the GitHub website only uploads 100 at a time.

**First time only: get the repo on your laptop**
1. Install **GitHub Desktop** from desktop.github.com and sign in.
2. **File → Clone repository** → choose `culfest-photos` → pick a location → **Clone**.

**Index the photos**
1. In the cloned `culfest-photos` folder, double-click **`indexer.html`** (opens in Chrome/Edge).
   If it doesn't open properly, use `https://pixelgokhale.github.io/culfest-photos/indexer.html` instead.
2. **Step 1:** **Choose "photos" folder** → select the **`photos`** folder inside the cloned `culfest-photos` folder → **Allow**.
3. **Step 2:** type the **gallery name** (e.g. `Day 1 – Dance`) and paste that gallery's **Pixieset link** → keep **Small previews** ticked → **Select a whole folder** → pick the same photos you uploaded to that Pixieset gallery.
   Students then see small previews here, plus a **"Full quality on Pixieset"** button that opens the right gallery.
   Do one batch per Pixieset gallery.
4. **Step 3:** **Start indexing**. It takes about 1–2 s per photo (2,000 photos ≈ 30–60 min). You can pause and continue later.
5. Wait for **Done!** Running it again with new photos **adds** to the index, and already-indexed photos are skipped.

**Publish**
In **GitHub Desktop**: you'll see all the new files → summary `Day 1 photos` → **Commit to main** → **Push origin**.
After 2–5 minutes, students can find their photos.

---

## Tips for accuracy
- Use sharp, well-lit photos. Very small faces at the back of crowds may not be found.
- Tell students: good light, face the camera, **no sunglasses or mask**, move closer when asked.
- **Tuning** in `config.js` → `FACE_MATCH`:
  - Strangers' photos appearing? Raise `strict` to `0.40`.
  - Own photos missed (they show in "Might be you")? Lower `strict` to `0.32`.

## Limits
- GitHub Pages allows about **1 GB** per site, which is roughly **2,500–3,000 photos** (they're shrunk to ~150–350 KB each). The Indexer shows the size and turns red near the limit. For more photos, make a second repo (e.g. `culfest-photos-day3`).
- Photos are **public** to anyone with the link. Don't index private photos.
- **Removing a photo:** delete `photos/pXXXXX.jpg` and `photos/thumbs/pXXXXX.jpg` → commit and push in GitHub Desktop.
- The InsightFace face models are free for **non-commercial** use, which a college fest is.
