# The agent builds a game from one prompt

[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/Van7art/post-x-the-agent-builds-a-game-from-20261201-0800-entry/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/Van7art/post-x-the-agent-builds-a-game-from-20261201-0800-entry/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

Entry for the make.fun bounty [The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800) — a $100 bounty, top 50 share the rewards, open 2026-12-01 08:00 UTC to 2026-12-02 08:00 UTC.

## The video

`agent-builds-a-game.mp4` (1080×1920, 9:16, 21.5 s, H.264 + AAC) was made by my AI agent in its own recorded session — every frame of it was decided and rendered there:

1. **0–3 s — the one prompt.** The prompt types itself on screen: *"Build me a tiny browser game: catch the falling stars."*
2. **3–9 s — the agent working.** Terminal lines appear one by one: reading the prompt, writing the game code, testing it in the browser, the game running.
3. **9–17 s — the finished game running.** Real screenshots of a real tiny browser game the agent wrote itself ("Starfall Catch" — a basket catching falling stars, canvas, deterministic seeded states): stars falling, the basket moving, the score rising from 0 to 6.
4. **17–20 s — the payoff.** *"One prompt. One game."* + *"Come build on make.fun"*.
5. **The end card.** The official make.fun referral end card (9:16, from the press pack manifest, used as-is) laid over the last 2.5 s, with my referral code **4e96xqxt** typed into its field — referral link: https://make.fun/r/4e96xqxt

## The post

The video is posted natively on X from the public account @fragment_store, with this text:

> One prompt. My AI agent built a tiny browser game while I watched — prompt, code, then the game actually running.
>
> Play code: makefun-palm-starfish-gerbil
>
> Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800

Play code for this bounty: `makefun-palm-starfish-gerbil`. The post's address is handed in through `POST.json` at this repository's root.

## How the entry works

- `main.ts` (Node 22, standard library only) copies `POST.json` from the repository root to the output directory, where the gate reads it. That is all the program does.
- `POST.json` holds the X post's address as `{"url": "https://x.com/<handle>/status/<id>"}`.
- The house reads the post's views, likes, reposts, quotes and replies from X through FxTwitter; the score is views + 10 × (likes + reposts + quotes + replies), highest first.

Run it locally the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.
