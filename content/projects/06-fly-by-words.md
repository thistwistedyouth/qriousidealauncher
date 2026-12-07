name: Fly By Words
link: https://flybywords.com/
colour: turquoise
line: A words visualiser for independent artists.
made: Made by a relay: one AI session after another, each starting the next.
picture: fly-by-words-computer.jpg
picture words: The first screen of Fly By Words on a computer: its title card with a gold ENTER button and three songs to play.

## What it is
A words visualiser for independent artists, at [flybywords.com](https://flybywords.com/): paste your lyrics, tap along to put them in time, choose a look, share a link.

It began inside the Qrious Bee repo, and moved to a repo of its own on 29 November 2026.

## On a phone and on a computer
![The first screen of Fly By Words on a computer: its title card with a gold ENTER button and three songs to play.](fly-by-words-computer.jpg) On a computer.
![The first screen of Fly By Words on a phone held upright: its title card with a gold ENTER button and three songs to play.](fly-by-words-phone.jpg) On a phone.

Both are the first screen, taken on 7 December 2026.

## How it was made
By a relay: one AI session after another, each starting the next. One prompt is kept in the project. Each session reads the notes, finds the first piece of work not done, does it, writes down what it did, and starts the next session. Clive pastes the prompt once and does something else.

What every session reads first: a rules file, a status note, a decisions log in Clive's own words, so nothing is asked twice, and a written brief for each piece of work. Its briefs are numbered past 300. Every new part sits behind a switch, so it can be turned off without taking the site down. A quick round of checks runs on every save, and the upload to the live site only happens if it passes.

Qrious Coding counts 403 saves in its first six days in its own repo, from 29 November to 4 December 2026.

### It does not make its videos with AI
Clive wanted lyric videos for his songs. The easy route was an AI video maker, which makes fresh footage every time, for every song. He built Fly By Words instead. AI helped build it. It does not make the videos: each one is drawn by ordinary code in the browser. As Qrious Coding puts it, the thousandth video needs no more AI than the first. [That is told here.](https://qriouscoding.com/journal/046-would-we-break-the-world/)

## How long a run took
[clock: Run 11, the compact front]
21:49 The run is planned: ten legs written into the relay file, Clive's answers in the decisions log. (3 December)
22:26 Leg 84: the contract, and a mock to look at.
22:39 Leg 85: the ribbon and the radio.
22:53 Leg 86: the pad buttons and the clean screen.
23:07 Leg 87: the tray, the chips and the moods. A planned stop, for Clive to look before the next.
23:34 Leg 88: the words tray.
23:58 Leg 89: three new words styles.
00:09 Leg 90: two more words styles. (4 December)
00:25 Leg 91: the logo tray.
00:34 Leg 92: the logo's effects.
10:15 Leg 93: the walk and the stop. Every part tried in a test browser, the snags mended, one checklist for Clive. The run stops.
from: [A relay, by its times](https://qriouscoding.com/evidence/4-a-relay-by-its-times/), from the times the saves carry in the repo, 3 and 4 December 2026.
[end]

Legs came nine to twenty-seven minutes apart through the night. The last leg is never more building. It is the walk and the stop, so a person looks before anything else is added.

## What went wrong
All of it is written down at Qrious Coding, with what was done about it.
- **A fault nobody saw (4 December).** A leg left a fault in the front page: the picture kept moving but every control was gone. The relay built six more legs on top of it for about ninety minutes, because no check ever opened the page. Now the first thing a relay builds is a check that opens the page and sees that it starts.
- **A power cut (4 December).** The power went off in the middle of a piece of work. Nothing was lost, because nothing half finished had been saved and the notes said where to pick up. The same prompt was pasted again.
- **The rules file grew too long.** Every lesson became a line, until sessions were slower to start. It was cut back to under about 40 kilobytes, with the long version moved into notes.
- **The antivirus (5 December).** On Clive's Windows computer the antivirus blocked the project's test server again and again, because each session works in a new folder. The fix was one exception for the folder that holds all the sessions' folders. Whether that fix held is not yet known.
- **The relay stopped after one leg (6 December).** A leg that stops to wait for a long check has ended its turn, and the app starts a new session only in a turn that a person's own message began. The fix: start the first leg in the project the run belongs to, and say in the prompt "Do not stop to wait."

## Not told yet
Who it helps, in his words, is marked "pending" on Qrious Coding. It is left out here, not guessed.

## Where this is written
- [Fly By Words on Qrious Coding's bench](https://qriouscoding.com/bench/fly-by-words/), with its diary
- [The relay era, in The Journey](https://qriouscoding.com/journey/3-the-relay-era/)
- [Why the relay stopped after one leg](https://qriouscoding.com/journal/034-why-the-relay-stopped-after-one-leg/)
- [The antivirus and the folder that keeps changing](https://qriouscoding.com/journal/028-the-antivirus-and-the-folder-that-keeps-changing/)
