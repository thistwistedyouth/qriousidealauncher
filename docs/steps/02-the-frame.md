WHO DOES THIS HELP?
A visitor given the link: the card in their message already shows a clock, and the first screen shows eight things made and an empty ninth frame that could be theirs. And the five legs after this one, which add a page by adding a text file.

# Brief 02: The frame (the showcase relay, leg 1)

Written: 2026-12-07, 03:15. Built the same hour.

## What I asked
"The look is: B. The podcast is taking guests: yes. The mailbox qrious@qriousidealauncher.com exists: yes" (7 Dec, the relay's prompt), on top of `docs/RELAY.md`, leg 1, and `docs/PLAN.md`, sections 5, 6 and 7.

## What to build
1. THE WORDS AS TEXT FILES in `content/`: `site.md` for the shared words and the two facts from the prompt, `front.md` for the front page, one file for each project in `content/projects/`. How they are written is in `docs/WORDS.md`.
2. THE SMALL BUILD, `tools/build.mjs`: plain Node, nothing to install. It turns `content/` and `look/` into `site/`. GitHub runs it, then the quick round, then uploads `site/`. The folder `public/` goes.
3. LOOK B on every page the build makes: white, ink, nine frames, each project on its own colour, the ninth empty with a dashed edge.
4. THE FRONT PAGE REBUILT from the files, saying what the bones said.
5. THE QUICK ROUND covers every page the build makes (`tools/check.sh`, `tools/check.mjs`).
6. THE PICTURE A SHARED LINK SHOWS: the timetable with its last row, 01:17, Live (`content/pictures/share.png`, made from `tools/share-picture.html`).
7. THIS SITE'S OWN CLOCK beside the first: 01:46 to 03:05, the refused upload left in.

## Not in this brief
- Pictures of the eight sites (leg 2), a page for each project (leg 3), the page on how an idea gets launched (leg 4), the page for the podcast and your idea (leg 5), the ten-second top (leg 6).
- A form. Scripts. Anything loaded from another site.

## Done when
- https://qriousidealauncher.com/ shows look B, and the same facts as the bones.
- Changing a word in `content/` and saving changes the live page.
- The checks pass, STATUS.md is up to date and the report is written.

## I decided for you
- THE INVITATION IS SHOWN NOW, not held back until leg 5, because both of your answers were "yes" and look B's first screen is built around it. It is short: one address, what to send, what is kept. Leg 5 makes its full page. To undo: change either "yes" to "not yet" in `content/site.md` and the page goes back to saying what is being made.
- "APPLY" IS ONE EMAIL to qrious@qriousidealauncher.com (the choice of 02:34). The podcast is not named.
- THE FRAMES CARRY NO PICTURES YET, because none are taken. Each shows its number, its name and one line on its colour. No box that says "picture goes here": the site never shows a thing it does not have.
- EACH FRAME LINKS TO THE LIVE SITE until leg 3 makes its page.
- THE HEADLINE IS LOOK B'S: "Eight things one person made. Yours could be the ninth." The bones' headline, forty-seven minutes, is now the heading over the two clocks.
- THIS SITE'S CLOCK SAYS WHAT WENT WRONG: the upload was refused at the server's login from 02:07 to 03:05. Your answer 8: all of it, plainly.
- THE SHARED PICTURE keeps the timetable and wears look B: white, ink, the eight colours along its foot.
- THE WORDS ARE `.md` FILES, the kind Qrious Coding uses, because GitHub shows them as readable pages.
- `site/` IS NOT SAVED in the project. GitHub builds it fresh on every save, so it can never fall out of step with the words.
- THE WEIGHT LIMIT is now 60 kilobytes for a page's words and styles, and 600 with its pictures. Leg 2 may tighten it.
