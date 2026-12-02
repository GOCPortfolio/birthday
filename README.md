# Mrs. Unwana Caleb Umah | 50th Birthday Invitation Website

A long, animated, mobile-first invitation: gold envelope with wax seal, floating gold artifacts, countdown, programme with a hand-drawn winding line, photo gallery, birthday wishes, RSVP and background music.

## 1. What is in the folder

| File | What it does |
|---|---|
| `index.html` | The page structure and the link-preview (WhatsApp/Facebook) tags |
| `styles.css` | Looks. Colours are the variables at the very top |
| `script.js` | **`CONFIG` at the top holds all wording and settings.** The code below it needs no editing |
| `google-apps-script.gs` | Receives RSVPs and wishes into a Google Sheet |
| `set-address.py` | Writes your real web address into the 4 places that need it |
| `og-image-2.jpg` | The picture shown when the link is shared (sealed envelope) |
| `assets/` | Photos, gold artifacts, music, textures |

## 2. Editing wording and switching sections on or off

Open `script.js` in any text editor (Notepad is fine). Everything between `const CONFIG = {` and `APP CODE` is yours to change: names, date, venue, programme, journey, FAQ, vendors, phone numbers.

To hide a section set it to `false` in `sections`, for example `gallery: false`. The gift section is already off. To show the WhatsApp group block, paste the invite link into `group: { link: '' }`.

The link-preview tags and the page title in `index.html` (top of the file) are plain text; change them there if a name ever changes.

## 3. Things still to confirm (placeholders I chose)

1. **Programme times after 4:00 PM.** "Dinner & Small Chops", "Cake & Toasts" and "Thanks & Farewell (9:00 PM)" are my suggestions, marked `tbc: true`. Edit `programme` in `CONFIG`.
2. **Dress code.** I used "gold, white and peach" (your site colours). Change `dress` and the FAQ if different.
3. **Parking.** The FAQ tells guests to call Mr. Caleb Umah. Replace with real parking details.
4. **City.** The address reads "No. 10, Udo Udoma Road, Uyo" (the map pin is in Uyo). Change `venue.city` if wrong.
5. **Journey.** Only the family's opening line is used, split into three moments. Replace or extend with the real milestones.
6. **Host line** shows "Mr. Caleb Umah".
7. **Website developer credit** (last item in `vendors`) reads "G.O.C | BrandStrategist". Delete that line if not wanted.
8. **Known-by name** on the first screen is "Unwana".
9. The RSVP link and web address are already filled in (`https://gocportfolio.github.io/birthday/`). Test one RSVP and one wish, and check the Apps Script is deployed with access "Anyone".

## 4. Photos

All photos are in `assets/` as `p01.webp` (full size) and `p01-sm.webp` (thumbnail). To replace one, export a new picture with the same file name (WebP, about 900 to 1400px wide for the full size, about 480px for the thumbnail). To add one, copy a line in `CONFIG.gallery`. The photo that slides out of the envelope is `assets/envelope-card.webp` (about 6:7, portrait). The four first-screen slider photos are `assets/hs1.webp` to `hs4.webp`, listed in `CONFIG.hero.slides` (`pos` chooses which part of the photo stays in view).

The cake picture carries a faint "pngtree" watermark from its source. Swap `assets/art-cake.webp` for a clean one if you can.

## 5. RSVP and wishes into a Google Sheet (step by step)

1. Create a new Google Sheet, name it "Umah 50th RSVPs".
2. Click **Extensions, then Apps Script**.
3. Delete the sample code, paste everything from `google-apps-script.gs`, click **Save**.
4. Click **Deploy, then New deployment**. Gear icon, choose **Web app**.
5. Set **Execute as: Me** and **Who has access: Anyone**. Click **Deploy** and approve the permissions.
6. Copy the **Web app URL**.
7. In `script.js` paste it into `rsvp: { endpoint: '...' }`.
8. Open the live site, send a test RSVP and a test wish. Rows appear in the sheets "RSVPs" and "Wishes".
9. After any change to the script, use **Deploy, Manage deployments, Edit, New version, Deploy**.

Until the link is pasted, the form shows a friendly message pointing guests to the WhatsApp and Call buttons.

## 6. Link preview (WhatsApp, Facebook, Twitter)

The preview text is exactly "You are invited to celebrate with us." and the picture is `og-image-2.jpg`. To force a fresh picture after changing it, rename the file (for example `og-image-3.jpg`, and update the two tags) or share the link with `?v=2` at the end, then open Facebook's Sharing Debugger and click **Scrape Again**.

## 7. Put it online (free) and set your address

* **GitHub Pages:** create a repository, upload everything in this folder, then Settings, Pages, Deploy from branch `main`, folder `/root`. Your address is `https://USERNAME.github.io/REPO/`.
* **Netlify:** drag the folder onto app.netlify.com/drop.
* **Vercel:** import the repository or run `vercel` inside the folder.

Then run once: `python3 set-address.py https://USERNAME.github.io/REPO/`
(or by hand: replace `{{SITE_URL}}` in the 4 tags in `index.html` (canonical, og:url, og:image, twitter:image) and set `siteUrl` in `script.js`).

**Custom domain:** in your domain host add an `A` record for each of GitHub's four IPs (see GitHub Pages docs) for the bare domain and a `CNAME` for `www` pointing to `USERNAME.github.io`, then repeat the address step with the new domain.

## 8. Music

`assets/music.mp3` is Ada Ehi's "Congratulations" (ft. Buchi), the track you supplied, compressed to mono 40 kbps (about 1.5 MB) with a soft fade at the start and end. It starts when a guest taps the seal and fades in; a button top-right mutes it and remembers the choice. To change it, compress your own licensed MP3 with
`ffmpeg -i song.mp3 -ac 1 -ar 32000 -b:a 56k assets/music.mp3`
Please make sure you hold the rights to any song you publish.

## 9. Personal guest links

Add `?guest=Name` to the link and the envelope greets "Dear Name," and the RSVP name is filled in. Spaces become `%20`, and `&` becomes `%26`. Example: `https://.../?guest=Mrs%20Ada%20Obi`. Add `?nointro` to skip the envelope.

## 10. Before sending to guests

1. Fill the placeholders above. 2. Paste the RSVP link and test it. 3. Run `set-address.py`. 4. Confirm the preview image opens in a browser. 5. Facebook Sharing Debugger, then test in a fresh WhatsApp chat. 6. Test on a real iPhone (Safari), an Android phone (Chrome) and a laptop.
