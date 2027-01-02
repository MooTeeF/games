# Shab Neshini (شب‌نشینی) / Game Night

Four party games for one phone, in Persian and English, made by Summer Kabiri. Put the phone on the table, turn it sideways or mirror it to a TV.

**Play:** [فارسی](https://mooteef.github.io/games/) or [English](https://mooteef.github.io/games/en/)

![The menu with the four games](en/share.jpg)

## The games

| Game | How it works | Players | Persian | English |
| --- | --- | --- | --- | --- |
| **لب‌گزه** / Bite Your Tongue | One person guesses, the rest of the team explains the word without saying the forbidden ones. Only the guesser must not see the card. | 4 or more, in 2 to 4 teams | 1269 cards | 311 cards |
| **ادا اطوار** / All Hands | Charades: films, proverbs, jobs, animals, feelings and more. The actor reads the card, everyone else keeps their eyes shut, then the clock starts. | 4 or more, in 2 to 4 teams | 881 cards, 219 of them proverbs | 305 cards |
| **حاضرجواب** / Quick Wit | A quiz board. Pick a category and a value, answer first, steal from the others, bet on the last question. | 1 to 13, or 2 to 4 teams. Alone, you play against your own best score | 1590 questions | 648 questions |
| **ذره‌بین** / Close Up | A photo starts very close and slowly zooms out. The sooner you guess, the more points. | 2 or more | 273 photos | the same 273 photos |

- The Persian and English cards and questions were each written for their own language, not translated.
- You can add your own cards and questions in the first three games. They stay on your phone.
- The character is a mouth with arms and legs who pulls faces, faints, drinks tea and plays the drum, all drawn in code.
- The music and sounds are made in the browser too, with no recordings.
- No sign-up and no server of its own. Each player's games and scores stay in their own browser (local storage). Visits are counted with Google Analytics (page views, "Start a game" and "Send to friends" taps), which sets its own cookies; nothing about names, cards or scores is sent.

## Change or extend it

- `src/word/cards.txt`, `src/mime/cards.txt` and `src/trivia/q.txt` hold the cards and questions. In them `!` marks a harder one.
- `src/en/` holds the English cards and questions, written for English and not translated, and `strings.tsv`, the words on the buttons and pages.
- `src/` also holds each game's page. After a change, run `python3 build.py` (Python 3, nothing to install).
- Shared by all the games: `src/band.js` is the music, `src/body.js` draws the character (mouth, eyes, hands, shoes), smooths its motion and makes it look at your finger, and `src/moves.js` holds its gags and their sounds. After changing `body.js` or `moves.js`, run `python3 sync-zoom.py` before the build, so the zoom game gets them too.
- `fonts/` holds the only copies of the fonts. `src/hub/frames.cjs` redraws the characters on the menu and `src/hub/icon.cjs` the icons; both need Node with Playwright and are only run when the character changes.
- The `.html` files, `en/`, `fonts/` and `packs/` beside this file are the finished site that GitHub Pages serves. Commit them with your change.
- `zoom.html`, `en/zoom.html` and `packs/` are finished files; `build.py` does not make them.

New cards, corrections and fixes are welcome, and a card is one line of text. [CONTRIBUTING.md](CONTRIBUTING.md) shows how.

## Licences

- Code, cards and questions: [MIT](LICENSE).
- **Photos are not under MIT.** They come from Wikimedia Commons under CC0, CC BY, CC BY-SA or public domain. Each photo's author and licence are shown in the game and must stay with it.
- Fonts: Lalezar and Vazirmatn, under the SIL Open Font License ([Lalezar](licenses/OFL-Lalezar.txt), [Vazirmatn](licenses/OFL-Vazirmatn.txt)).
