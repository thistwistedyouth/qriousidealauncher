# How the words are written

Purpose: how the text files in `content/` become the site, so a word can be changed without touching code | Read when: you change or add words, a project or a page | Written: 2026-12-07 (leg 1)

## The files

| File | What it holds |
|---|---|
| `content/site.md` | The shared words: the name, the menu, the foot of every page. And THE TWO FACTS: whether the podcast is taking guests, and whether the mailbox exists. |
| `content/front.md` | The front page. |
| `content/projects/01-spam-radio.md` and the rest | One file for each project. The number at the front is its place in the order. Adding a project is adding a file. |
| `content/anything-else.md` | Any other file here becomes a page of its own, at `/anything-else/`. |
| `content/pictures/` | The pictures. Each needs one line in `docs/PICTURES.md`. |
| `look/style.css` | The look, for every page. |

`node tools/build.mjs` turns all of it into the folder `site/`. GitHub does that on every save. `site/` is never saved in the project.

## The shape of a file

The top is lines of `key: value`. Then one empty line. Then the body.

In the body:

| You write | It becomes |
|---|---|
| `## A heading` | A part of the page with that heading. |
| `## A heading {#idea}` | The same, and a link to `/#idea` lands on it. |
| `### A smaller heading` | A smaller heading. |
| A line of words | A paragraph. An empty line ends it. |
| `- words` | A list. |
| `1. words` | A numbered list. |
| `**words**` | Bold. |
| `[words](https://somewhere/)` | A link. Links inside this site start with a slash: `[How](/#how)`. |
| `![words for someone who cannot see it](a-file.jpg) A caption` | A picture from `content/pictures/`, with the caption under it if there is one. Pictures on lines one after another stand side by side: a computer one and a phone one (the phone one, named `-phone`, or any tall one, is kept narrow), or a strip of three. A strip of three is made for the front page: use two pictures on a project's page, not three. |
| `> words` | One very large line. |
| `=> [words](/somewhere/)` | A key: the one thing to press. |
| `{address}` | The mailbox's address. The build refuses to show it unless `content/site.md` says the mailbox exists. |
| `[the projects]` | The list of the projects, each with how it was made. |

## A clock

    [clock: Coding for Humanity]
    00:30 The idea.
    01:17 Live.
    from: [where the times are written](https://somewhere/)
    [end]

Every clock needs its `from:` line with a link. The build stops without one: every time on the site is a real one. Two clocks one after the other stand side by side.

## Words that show only when they are true

    [if applying is open]
    Words shown when the podcast is taking guests AND the mailbox exists.
    [otherwise]
    Words shown when it is not.
    [end]

The three the build knows: `[if applying is open]`, `[if the mailbox exists]`, `[if the podcast is taking guests]`. They read the two facts at the top of `content/site.md`. To close applying, change a "yes" there to "not yet" and save.

## A project's file

    name: Spam Radio
    link: https://spamradio.co.uk/
    colour: coral
    line: A radio of selected poetry and music.
    made: Made by pasting code from a chat window, a piece at a time.

The colours: coral, sky, yellow, lilac, pink, turquoise, orange, green. Add `picture: a-file.jpg` and `picture words: what it shows` and its frame on the front page shows the picture. Give the file a body, starting with a `## ` heading, and the project gets a page of its own at `/spam-radio/`; its frame then links there. At the foot of the page are links to the project made before it and the one made after it. Each part of a page is only there if it is true and known: where it is not, say so in a part called "Not told yet", and never guess.

## Looking before saving

    bash tools/check.sh
    node tools/serve.mjs

The first builds the site and runs the quick round on every page. The second shows the built site at http://localhost:4173/ on this computer.
