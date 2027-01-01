# Entensprung 🦆

A small browser game for German articles. Read the noun, pick **der**, **die** or **das**, and get the duck across the pond. Wrong pads sink.

德语冠词小游戏：看单词，选 der / die / das，送小鸭回家。选错就掉水里。

## Play / 怎么玩

- **Computer:** download `dist/Entensprung.html` and double-click it. It is one file and works offline.
- **Play online / 在线玩:** https://duck-ai-yy.github.io/entensprung/
- **Phone / iPad:** open the link above, then use "Add to Home Screen". After the first visit it also works offline. A downloaded HTML file often does not run properly from the iPhone Files app.

Controls: tap the buttons or the pads, or use `1` `2` `3` / arrow keys. `Enter` continues.

## What it does

- 300 common nouns: 100 each for A1, A2 and B1 (levels are approximate, not an official list)
- Missed words come back in the same run and at the start of later ones
- Ending rules (`-ung → die`) and notes on weak nouns
- Optional 8-second timer, German speech (uses your device's voice), Chinese or English hints
- No account, tracking, ads or external requests; progress stays in your browser

## Change the words

Edit `words.js`, one noun per line: `article|noun|English|中文|note`. Then run `node build.mjs`, which checks the list and rebuilds the single file. Articles, colours, voice and rules are in the same file, so it can be adapted to other languages.

## Status

A personal project, shared as is. Updates are not guaranteed.

Code, art and word list are original. MIT licence.
