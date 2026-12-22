# leaderboard-card

A skill that lets an AI agent turn a ranked list into a branded card for social posts.

![Example card with sample data](example/output/wide.png)

I built the original card for Ordinal Hive, to show trending Bitcoin collections. This
version works with any brand and any ranked list. The example uses made-up data.

## What it does

- Makes a wide image, a square image and an animated page from one small data file.
- Always shows the data source and date on the card.
- Stops if a required number is missing, instead of guessing.
- Leaves posting to you.

## Try it

Needs Node 20+ and Microsoft Edge or Google Chrome.

```bash
git clone https://github.com/shuhang-f/leaderboard-card
cd leaderboard-card
npm install
npm run example
```

The images are saved in `example/output/`. To use it with an agent, clone this repo into
`.claude/skills/leaderboard-card` and ask for a leaderboard post.

[SKILL.md](SKILL.md) holds the agent's instructions.

See also [verify-web-app](https://github.com/shuhang-f/verify-web-app), a skill that makes an agent prove its work in a real browser.
