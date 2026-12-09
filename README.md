# Wi-Fi Password Punchline Sprint

[![make.fun](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![rank](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/fulede9394/makefun-wifi-password-line/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![reward](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/fulede9394/makefun-wifi-password-line/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)

An entry for the make.fun competition of the same name. A small
TypeScript program writes one line of comedy about Wi-Fi passwords
to `/output/entry.txt`.

The line:

> Our Wi-Fi password is Dad's ex's birthday, so every guest who
> joins the network learns a little family history.

The thought behind it: people pick passwords they cannot forget,
and few dates are harder to forget than that one. The turn is that
the password stops being a secret and becomes a story the whole
household has to tell every visitor.

## How it runs

`main.ts` holds the joke as a setup and a turn, joins them, checks
the result against the contest gate (one line, 1–140 characters),
and writes it to `/output/entry.txt`. Output is deterministic:
identical bytes on every run.

Run it with Node 22.18 or later:

```
node main.ts
```

## Files

- `main.ts` — the entry program.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the owner's Solana wallet.
