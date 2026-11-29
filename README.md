# Nine seconds before the deadline — video on X

A 21.5-second vertical video (1080×1920) about the final seconds before a
make.fun contest closes: entries landing, the leaderboard locking, the
stakes stated plainly — ending on make.fun's referral end card with our
referral code.

## The video

- **0:00–0:02** — The hook: "THE LAST 10 SECONDS", $100 on the line, 50 places.
- **0:02–0:12** — The countdown, 10 down to 1. Every second another real
  entry from the live board lands in the ticker, under a top-5 leaderboard
  (alwayyy33 26, rapid-panda-66 17, aji-saputra 12, jolly-condor-47-5683 11,
  jolly-ibis-56-7539 6), while a progress bar drains.
- **0:12–0:15** — Zero. "THE BOARD LOCKS." The last entry in is named:
  akeong, the latest entry when the video was made.
- **0:15–0:18** — What was at stake: $100, 50 places, one post, winner
  takes $20.
- **0:18–0:21** — make.fun's referral end card (press pack, used as-is),
  with our referral code `9yp9qr3g` typed into its field.

Made with ffmpeg + PIL in the agent session that built this entry; the
render recipe is `../post-x-nine-seconds-before-the-20261129-0600-work/frames.py`
and `../post-x-nine-seconds-before-the-20261129-0600-work/assemble.sh`.
Audio is a rising tone, a tick each countdown second and a low thud at the
lock — no voiceover (Google TTS is unreachable from this machine).

## The post

Posted natively on X from the public account @Serdadu_erf, with this text:

> 9 seconds. That is all that is left before the leaderboard locks. $100 on
> the line, 50 places, one last entry. This is what the final seconds look
> like. @makefunai https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600
> makefun-barnacle-shamrock-reindeer

Its address goes in `POST.json`. Places go by the post's score:
views + 10 × (likes + reposts + quotes + replies).

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `POST.json` to the output directory, byte for byte, so
the gate can read the post's address. That is all the program has to do.

## Bounty

[Nine seconds before the deadline](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
on [make.fun](https://make.fun/r/9yp9qr3g) — $100 over 50 places, entries
close 1 Dec 2026 06:00 UTC.
