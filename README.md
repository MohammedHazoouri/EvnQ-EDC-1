# Our Christmas Story

A static website (HTML, CSS, vanilla JavaScript). No server, accounts, keys or installs.

## Run it
Unzip, then double-click `index.html`.
(Optional local server: `python3 -m http.server` in this folder, then open http://localhost:8000)

## Edit names and memories
Open `js/config.js` in any text editor. Replace everything in [SQUARE BRACKETS], brackets included.
- `anniversary: "2024-03-15"` (format YYYY-MM-DD) switches on the days and months counters.
- `{hisName}` and similar insert values from the top of the file.
- A double quote inside text must be written as \" . If the page goes blank, check quotes and commas.
- `highlightPlaceholders: false` removes the gold highlight.

## Add photos
Copy images into `assets/photos/` (JPG, PNG or WebP, ideally under 500 KB each; convert iPhone HEIC to JPG).
Write the path in config.js: `photo: "assets/photos/january.jpg"` (timeline and special moment)
or `src: "assets/photos/photo1.jpg"` (gallery). File names are case-sensitive once online.

## Add songs
In `songs`: fill `title`, `artist`, `note`; paste a Spotify or YouTube link in `url`.
Optional: `cover: "assets/photos/cover1.jpg"`, `audio: "assets/audio/our-song.mp3"` (only audio you have the right to use).
Nothing autoplays. "Choose a song from this device" plays a local file without uploading it.

## Replace the logo
Overwrite `assets/logo.jpg` with a square image of the same name. The link is `LINK` in `js/watermark.js`.
For any new page, add `<script src="js/watermark.js" defer></script>` (adjust the relative path).

## Publish for free
**Netlify Drop:** go to https://app.netlify.com/drop and drag the whole folder in. Sign up if asked so the site stays online.
**GitHub Pages:** create a repository, upload the folder's contents (index.html at the top level),
then Settings > Pages > Deploy from a branch > main / root.
A published site can be seen by anyone who has the link, and a free GitHub Pages repository is normally public,
so think about which private memories and photos you include.

The bucket-list ticks and added items are saved only in the browser on that device.
