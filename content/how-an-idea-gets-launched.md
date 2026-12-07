title: How an idea gets launched
description: One launch told by the clock, from a sentence at 00:30 to a live site at 01:17, with a picture of each step on GitHub and what a person needs before they start.
headline: How an idea gets launched
lead: One real launch, minute by minute, from the same night as the first clock on the front page. Each step has a picture where there is one, and what went wrong is left in.

## What you need before you start {#need}
Nothing here is code. These are the things the launch of Coding for Humanity began with, as Qrious Coding writes them down.

- **An idea in one sentence, and who it helps.** Everything else waits for that. The question every launch here is held to: would you burn a tree for this?
- **A name, bought before it is written down anywhere.** Qrious Coding's note: a project's notes can be read by anyone, so buy the name first. Have a second name ready, because the one you want may be taken.
- **A place to put the site.** Coding for Humanity uses plain files on a Linux package at a hosting company, the same as this site, so there is no database to move if the project is handed on.
- **A free account at GitHub**, where the project's code and notes have a home of their own. Choose Public if the project is meant for everyone to read, Private if not: in a public project anyone can read every file, every picture and every note.
- **A paid Claude plan**, for Claude Code, the AI that builds in your project. Qrious Coding's first procedure says it needs one.
- **A password manager**, to make and keep the long password for the upload. The password is typed once into GitHub's locked settings and into the host, and nowhere else, and never into a chat.

## The launch, by the clock {#clock}
[clock: Coding for Humanity]
00:30 The idea: a pledge that code should give back more than it takes.
00:37 The name is bought.
00:47 The hosting is made.
00:54 The code has a home, and the four keys for the upload are in.
01:12 One sentence says what the page is for.
01:17 Live.
from: [Coding for Humanity](https://codingforhumanity.com/), 7 December 2026. The times are from its own diary, in Qrious Coding's journal: [a third site, from an idea to its keys](https://qriouscoding.com/journal/056-a-third-site-in-seventeen-minutes/) and [the bones of a site](https://qriouscoding.com/journal/057-the-bones-of-a-site/).
[end]

Forty-seven minutes from the idea to a page anyone could open. The slow part was never the page: the first four rows are the set-up, and Qrious Coding counts from the name bought to the keys in as seventeen minutes. Then, Qrious Coding says, the page took six.

## Step by step {#steps}

### 00:30 and 00:37: the idea, and the name
The idea was one sentence about code giving back more than it takes. At 00:37 Clive wrote "bought it": the name is his. Then he asked which kind of hosting, and the answer came back as plain files on a Linux package, as above.

### 00:47: the hosting
The package exists. He is on the host's page for SSH, a way of logging in to a server and typing commands there, and it asks for a key. **No key was needed.** That is the page he did not need: the folder was new and empty, and the everyday job, copying the site to the server each time a change is saved, is done by GitHub with an upload login, and that is FTP, not SSH.

At the host's page for FTP accounts the login is made for this one site: a long password from a password manager, the lock set to stay unlocked, and the folder the login opens in noted down. The server's own address and login name are not shown here or on Qrious Coding's page, on purpose.

### 00:54: the code's home
On GitHub, press the plus at the top right, then **New repository**. A repository is a project's home: every file in one place, every change kept with a line saying why.

![GitHub's plus menu at the top right, open. The choice called New repository has a red ring round it.](qc-github-new-repository-menu.png) The plus, then New repository.
![GitHub's Create a new repository form. Ringed 1: the name, coding-for-humanity. Ringed 2: who can see it, set to Public. Ringed 3: the green Create repository button. Everything else is left as it comes.](qc-github-create-repository.png) Three things to set, and nothing else. 1 is the name, in small letters with hyphens. 2 is who can see it: Public, for a project meant to be picked up. 3 makes it.

### 00:54: the four keys
This is the step the whole upload depends on. The login for the upload goes into GitHub's locked settings, under four names, so GitHub can use it and nobody can read it back, not even you, and no AI session ever sees it. In the project: **Settings, then Secrets and variables, then Actions, then New repository secret**, once for each name, spelled exactly:

- **FTP_SERVER**: the server's address for uploads, bare, with nothing in front of it.
- **FTP_USERNAME**: the upload login's name, all of it, even if it looks like a web address.
- **FTP_PASSWORD**: the password just set.
- **FTP_FOLDER**: if the login already opens in the web folder, a full stop and a slash, which means "right here". If not, the web folder's name with a slash after it.

![The Settings menu of a GitHub project and the page Repository secrets. Ringed 1: Secrets and variables, then Actions. Ringed 2: the green New repository secret button. The page says this repository has no secrets.](qc-github-secrets-empty.png) Before: no secrets yet. 1 is where to go. 2 is the button to press for each name.

This is what done looks like. The names can be read. What was typed into them cannot, by anyone, ever again.

![The list of repository secrets after the four were added: FTP_FOLDER, FTP_PASSWORD, FTP_SERVER and FTP_USERNAME, each with a padlock and the time it was last updated. Only the names show, never a value.](qc-github-four-secrets.png) After: four names. Count them.

At 00:54 Clive wrote "ok that is all added". Two things Qrious Coding warns about here: an entry is kept only when the green button under it is pressed, so typing is not saving; and a value can never be read back, so if you are unsure, replace it. Its fifth procedure, [the keys stay with you](https://qriouscoding.com/procedures/5-the-keys-stay-with-you/), has the rest.

### 01:12: one sentence says what the page is for
The code had a name and a home, and nothing else. Clive said in a few lines what the page was for: a nicely presented page explaining how AI coding can and should be done more efficiently, with a pledge, and no harvesting of anyone's email. Before anything was built, the answer was: the page tonight; the signing, which needs somewhere to keep a list, as a plan with questions for him; and a page that says which is which.

### 01:17: live
The page, its checks and its notes were saved. The upload started by itself, and within the minute GitHub had read the new page at its address. At 01:44 a picture of it open on his own computer, and his words: "wow that worked good". The page runs no scripts, fetches no fonts and nothing from anywhere else, and weighs 12 kilobytes.

## What went wrong, and what was left unbuilt {#wrong}
- **The first pledge was not his.** The page went up with four tidy lines a session had written, marked as a first draft. He replaced them with two sentences and a question of his own. Qrious Coding's note: a draft's best use is to be replaced.
- **The page he did not need**, above: the host's page for SSH, which asks for a key that was not needed.
- **Signing is not built.** Asking people to sign means keeping a list, and plain files cannot keep one. The plan is written and waits for his answers. The page says which part exists and which does not.

## Take it further {#procedures}
The method behind these steps is written down, with its mistakes, at Qrious Coding. Its eight procedures, in the order to read them:
1. [Stop carrying code by hand](https://qriouscoding.com/procedures/1-stop-carrying-code-by-hand/): put the whole project in one place on GitHub and let the AI work there.
2. [Write the rules once](https://qriouscoding.com/procedures/2-write-the-rules-once/): one file every session reads first.
3. [Talk it through before anything is built](https://qriouscoding.com/procedures/3-talk-it-through/): a plan in plain words.
4. [One small brief at a time](https://qriouscoding.com/procedures/4-one-small-brief-at-a-time/): a piece you can check, and a report in plain words.
5. [The keys stay with you](https://qriouscoding.com/procedures/5-the-keys-stay-with-you/): the upload's login, entered once in a locked place.
6. [Tests and switches](https://qriouscoding.com/procedures/6-tests-and-switches/)
7. [Decisions and ideas written down](https://qriouscoding.com/procedures/7-decisions-and-ideas-written-down/)
8. [The relay](https://qriouscoding.com/procedures/8-the-relay/): one session starts the next.

## Where this is written {#sources}
- [A third site, from an idea to its keys, in seventeen minutes](https://qriouscoding.com/journal/056-a-third-site-in-seventeen-minutes/): the first three rows, the four keys, and the four pictures, which are copies from there, taken on 7 December 2026.
- [The bones of a site, from one sentence](https://qriouscoding.com/journal/057-the-bones-of-a-site/): the last rows, and what was built.
- [Coding for Humanity on Qrious Coding's bench](https://qriouscoding.com/bench/coding-for-humanity/)
- [The procedures](https://qriouscoding.com/procedures/)

## Your turn {#yours}
Every step above is one a person who is not a coder did. If you have an idea, the first step is one sentence, and who it helps.

=> [Send in an idea](/your-idea/)
