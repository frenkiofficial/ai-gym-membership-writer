# AI Gym Membership Writer

A small, working web demo that writes gym renewal reminders, trial invitations, and
"we miss you" messages for WhatsApp, SMS, or email.

## What it does

- Three ready-made presets (renewal, free trial, win-back) plus fully editable details:
  gym, member, plan, coach, date, time, price, discount, validity, and included perk.
- Calculates what the member actually pays after discount (including FREE trials and
  per-month cost for multi-month passes).
- Generates three message variants in Friendly, Professional, or Short & sweet tone,
  each with a clear reply action and an opt-out line.
- Scores send readiness out of 100 with a ten-point checklist, shows character counts,
  and copies the selected message to the clipboard.

## Run it

Open `index.html` in a browser — no build step, no API key. Files: `index.html`,
`styles.css`, `data.js` (sample presets), `app.js` (message logic).

Built by [@frenkiofficial](https://github.com/frenkiofficial)
