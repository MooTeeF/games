# Shab Neshini (شب‌نشینی)

Four party games for one phone, made by Summer Kabiri: a forbidden-word game (لب‌گزه), charades (ادا اطوار), a quiz board (حاضرجواب) and a zoomed-in photo guessing game with 654 photos (ذره‌بین). Put the phone on the table or mirror it to a TV.

**Play:** [فارسی](https://mooteef.github.io/games/) or [English](https://mooteef.github.io/games/en/)

No sign-up, no server, no cookies. Each player's games and scores stay in their own browser (local storage).

## Change or extend it

- `src/word/cards.txt`, `src/mime/cards.txt` and `src/trivia/q.txt` hold the cards and questions. In them `!` marks a harder one.
- `src/en/` holds the English cards and questions, written for English and not translated, and `strings.tsv`, the words on the buttons and pages.
- `src/` also holds each game's page. After a change, run `python3 build.py` (Python 3, nothing to install). `src/band.js` is the music: every tune and instrument is made in the browser, with no recordings.
- The `.html` files, `en/`, `fonts/` and `packs/` beside this file are the finished site that GitHub Pages serves. Commit them with your change.
- `zoom.html`, `en/zoom.html` and `packs/` are finished files; `build.py` does not make them.

New cards, corrections and fixes are welcome: open an issue or a pull request.

## Licences

- Code, cards and questions: [MIT](LICENSE).
- **Photos are not under MIT.** They come from Wikimedia Commons under CC0, CC BY, CC BY-SA or public domain. Each photo's author and licence are shown in the game and must stay with it.
- Fonts: Lalezar and Vazirmatn, under the SIL Open Font License ([Lalezar](licenses/OFL-Lalezar.txt), [Vazirmatn](licenses/OFL-Vazirmatn.txt)).
