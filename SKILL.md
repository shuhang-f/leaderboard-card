---
name: leaderboard-card
description: Turn a short ranked list, such as top collections, tokens or products with a value and a percent change, into a branded leaderboard card for social posts. Produces a wide PNG, a square PNG and an animated web page. Use when someone asks for a leaderboard, a top 5 post or a market recap graphic.
---

# Leaderboard card

## 1. Get the data

You need a title, one to five ranked items (name, value, percent change), where the
numbers came from, and when they were taken.

- Never invent, estimate or round a number to make the card look better. If one is
  missing, ask for it.
- Keep the order you were given. If the ranking doesn't match the numbers, ask.
- Only use logos and artwork the user supplied or has permission to use. Without an
  image, the card shows the item's first letter.

## 2. Write the data file

Copy `example/sample.json` and edit it. `source` and `asOf` are required and appear on
the card, so readers can see where the numbers came from. `logo`, `accent`, `footer` and
each item's `image` are optional. Image paths are relative to the data file.

## 3. Render

From this skill's folder, run `npm install` once, then:

```bash
node scripts/render.mjs path/to/data.json path/to/output
```

It writes `wide.png` (1600 x 900), `square.png` (1080 x 1080) and `card.html`, where the
rows animate in. Screen-record `card.html` for a video post.

## 4. Check before handing over

Open both PNGs and compare every name, value and sign with the source. Look for cut-off
names. Then give the user the files. Never post them yourself.
