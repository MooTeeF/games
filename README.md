# Shab Neshini (شب‌نشینی)

Four party games for one phone: a forbidden-word game, charades, a quiz board and a zoomed-in photo guessing game.
Made by Summer Kabiri.

- `site/` is what gets served. `site/zoom.html` and `site/packs/` are finished files from the zoom game's own source.
- `src/` holds the other pages, their questions and cards. After a change, run `python3 build.py` and commit `site/` too.
- `wrangler.jsonc` publishes `site/` as a Cloudflare Worker with static files.

Photos come from Wikimedia Commons; each photo's author and licence are shown in the game and must stay there.
