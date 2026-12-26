# Linada Games

Website for Linada Games: https://linadagames.web.app (Firebase Hosting, deployed by `.github/workflows/firebase-hosting.yml` on every push to `main`; also served at https://linadagames.github.io)

- `index.html` – studio home page
- `games/` – games list with Google Play / App Store links; `games/<game>/privacy.html` holds each game's privacy policy (English + Turkish)
- `i18n.js` – Turkish for Turkish devices, English otherwise (TR/EN switch in the header); privacy pages carry both languages
- `privacy.html` – general Linada Games privacy policy (English + Turkish)
- `app-ads.txt` – AdMob authorized sellers
- `play/` – web version removed; redirects to the game page

Games on the site: Timber Gates, Bus Depot Puzzle, Marble Twist, Bolt Pop!, Color Gate Puzzle, Colorbus, Numblitz, Mind Math, Wiggly Lizards, Crown Blast: Gem Puzzle (iOS).
