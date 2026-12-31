# New Year surprise

Open `index.html`. It is one self-contained file (fonts, photos and music included) and works offline.

- **Edit in the browser:** open `index.html#edit`, change names, photos, letter or song, then "Save as a file to send".
- **Extras** (open-when letters, quiz, jar notes, coupons, last question): all the text is in `src/content.json`.
- **Edit in code:** change `src/content.json`, `src/photos/`, then run `python3 build.py`.
- **Your own song:** put it at `src/song.mp3` (or `.m4a`) and run `python3 build.py`. Without one, a music-box "Auld Lang Syne" plays.
