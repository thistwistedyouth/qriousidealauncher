WHO DOES THIS HELP?
Someone with a good idea and no code: they see what one person has already launched, how long it took and how it was done, and they are invited to send in an idea of their own. And whoever those ideas then help.

# Qrious Idea Launcher: the rules every session reads first

## What this is
qriousidealauncher.com: a site that showcases what Clive has made, shows how an idea goes from one sentence to its own address, and takes in ideas to launch: by one email for now, with no form.
It was begun on 7 December 2026 with the Qrious Coding method. Its story so far is in `docs/diary/`.

## Who I am
Clive. I am not a coder. Explain every step in plain words, explain any jargon the first time, and ask me before anything that cannot be undone.

## Rules, no exceptions
- No passwords, keys or tokens in any file, any saved change or the chat. The server's login is in GitHub's locked settings and nowhere else. The server's address and login name are not written in any file either.
- This project is public: anyone can read every file and every note. Nothing private goes in it. A name that is not yet bought is never written down here.
- No em dashes anywhere. Commas, full stops, hyphens.
- THE TRUTH RULE: the site never shows a thing it does not have. No way to send an idea until one works. No clock that was not kept. No project called launched that is not live.
- EVERY TIME ON THE SITE IS A REAL ONE, from a project's own diary or saves, with a link to where it is written.
- THE SITE KEEPS ITS OWN PROMISE: no cookies, no analytics, and light by default. Clive, 7 Dec: "we are flexible please go with what is helpful". So a script or a video is allowed only where it truly helps a visitor, on the terms in `docs/PLAN.md`, section 4, and the foot of each page always says truly what that page does. `tools/check.sh` holds every page to what it says.
- NOTHING ABOUT A PERSON IS KEPT until Clive has agreed how (`docs/PLAN.md`).
- ONLY WHAT HIS OTHER SITES ALREADY SAY IN THE OPEN is said about them here. No client, no person but Clive, nothing about anyone's health or life.
- EVERY IDEA LAUNCHED HERE IS HELD TO THE PLEDGE at codingforhumanity.com: it helps people, and it is worth the power it takes. Would you burn a tree for this?
- Plan before building: nothing is built that is not in `docs/PLAN.md` or a brief in `docs/steps/`. A new idea costs one line in `IDEAS.md` first.
- It works for everyone: by keyboard alone, with scripts off, on a phone held upright (try 390 by 664), with colour never the only signal.

## How a change reaches the live site
A save to `main` is live within a few minutes: GitHub builds the site from `content/` into `site/` and runs the quick round on every page (`bash tools/check.sh` does both), then uploads the folder `site/` to the server (`.github/workflows/publish.yml`). The words are text files: how they are written is in `docs/WORDS.md`. Run the quick round yourself first. After the save, open https://qriousidealauncher.com/ and look. A green tick on GitHub is not proof, and a red cross is not proof either.

## Every session
- Starts by reading `STATUS.md` and `DECISIONS.md`, and reads `DECISIONS.md` before asking Clive anything.
- When Clive decides something, adds one line to `DECISIONS.md`: the date and his words in quotes. Choices made without him go under their own heading there, each easy to undo.
- Writes each piece of work as a brief in `docs/steps/` first, copied from `docs/BRIEF.md`.
- Adds one entry to `docs/diary/` for work that changes what is seen.
- Ends by bringing `STATUS.md` up to date and giving the report in the shape of `docs/REPORT.md`.

## Where things are
| File | What it is |
|---|---|
| `CLAUDE.md` | These rules |
| `STATUS.md` | Now, next, what waits for Clive, known issues |
| `DECISIONS.md` | One line per decision, in his words |
| `IDEAS.md` | Parked ideas |
| `docs/PLAN.md` | The plan |
| `docs/RELAY.md` | The relay: its legs, and the one prompt that starts each |
| `docs/steps/` | One brief for each piece of work |
| `docs/diary/` | The project's own diary |
| `docs/BRIEF.md`, `docs/REPORT.md` | The blank brief, and the shape of every report (from the Qrious Coding kit) |
| `content/` | The words of every page, as text files, and the pictures (`docs/WORDS.md`, `docs/PICTURES.md`) |
| `look/style.css` | The look, for every page: B, the contact sheet, in colour |
| `static/` | Files copied to the site as they are |
| `site/` | The built site. Made fresh by the build, never saved in the project |
| `tools/build.mjs` | The small build: `content/` and `look/` into `site/` |
| `tools/check.sh` | The quick round: builds, then checks every page (`tools/check.mjs`) |
| `tools/serve.mjs` | Shows the built site on this computer, to look before a save |
| `.github/workflows/publish.yml` | What GitHub does on every save to `main` |
