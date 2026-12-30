# Contributing

Thank you for wanting to add to Game Night (شب‌نشینی). The easiest contribution is a card, and a card is one line of text. You do not need to know how to code.

**فارسی:** برای اضافه کردن کارت، سؤال یا ضرب‌المثل لازم نیست برنامه‌نویس باشید. هر کارت یک خط متن است. می‌توانید همان خط را در یک [issue](https://github.com/MooTeeF/games/issues/new) بنویسید تا اضافه شود، یا خودتان فایل را ویرایش کنید و pull request بفرستید.

## The quickest way

Open an [issue](https://github.com/MooTeeF/games/issues/new) and write your cards, questions or corrections in it, in Persian or English. Someone will add them.

## Adding cards yourself

Each deck is a plain text file. A line that starts with `#` opens a category. A `!` at the start of a line marks a hard card.

| Game | Persian file | English file | One line looks like |
| --- | --- | --- | --- |
| Forbidden words | `src/word/cards.txt` | `src/en/word-en.txt` | `ته‌دیگ\|برنج,قابلمه,برشته,سیب‌زمینی,کف` (the word, then five forbidden words) |
| Charades | `src/mime/cards.txt` | `src/en/mime-en.txt` | `!آژانس شیشه‌ای` |
| Quiz | `src/trivia/q.txt` | `src/en/trivia-en.txt` | `question\|right answer\|wrong\|wrong\|wrong`, with `!` to `!!!!` for harder ones |

What makes a good card:

- People at a party can get it. Hard is fine, obscure is not.
- Charades cards are short and natural, something a person can act out.
- A forbidden-words card bans the five words you would reach for first.
- A quiz question has one answer that is clearly right, and you have checked it.
- English cards are written for English speakers, not translated from the Persian ones.

Then run the build and commit its output together with your change:

```
python3 src/word/check.py   # only for the Persian forbidden-words deck; run it inside src/word
python3 build.py            # in the repository root; Python 3, nothing to install
```

Open any of the `.html` files in a browser to try your cards.

## Bigger ideas

- **Another language.** `src/en/` shows how a language is made: its own decks, and `strings.tsv` for every word on the buttons and pages.
- **A new game.** Each game is one folder in `src/` that builds into a single page. They share the character (`src/body.js`), its gags (`src/moves.js`) and the music (`src/band.js`).
- **Fixes** to layout, sound or wording on a particular phone or browser. Say which device and browser you saw it on.

For anything larger than cards, open an issue first so we can agree on the idea before you spend time on it.

## What to keep in mind

- Photos in the zoom game are not accepted through pull requests for now, because each one needs its licence and credit checked.
- No sign-up, ads or paid services. The games run from static files and keep cards, names and scores in the browser. The only outside script is Google Analytics, which counts visits and taps on "Start a game".
- By contributing you agree that your code, cards and questions are released under the [MIT licence](LICENSE).
