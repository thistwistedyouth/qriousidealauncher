# 003: The pictures

7 December 2026. The showcase relay, leg 2.

## What he asked
The relay's leg 2: each of the eight live sites opened and pictured on a phone and on a computer, made small, checked for anything private.

## By the clock
- 03:21. Leg 2 starts.
- 03:23. A first try with the browser's plain screenshot command is wrong for a phone: the browser will not make a window narrower than about 500 wide, so the page is cut off at the side.
- 03:27. Mended: the browser is driven by a short script that sets the screen size itself and waits nine seconds for each site to settle. Spam Radio's first try showed a half-typed word; the wait fixed it.
- 03:29. All eight sites opened. Sixteen pictures looked at one by one.
- 03:30. LineSwiper's feed shows other people's names under their cards. They were blurred out of both pictures.
- 03:33. Saved, uploaded, and the front page seen live with the eight pictures in their frames.

## What was built
- SIXTEEN PICTURES: the first screen of each of the eight sites, on a phone (390 wide) and on a computer (960 wide), as small JPEGs, 463 kilobytes in all.
- EACH FRAME on the front page shows its site's computer picture. The phone ones wait for each project's own page (leg 3).
- ONE LINE EACH in `docs/PICTURES.md`: what it shows, where it was taken, and what was checked.

## What it taught
- A SCREEN IS NOT A SCREENSHOT. The same site looks different at the size of the window the picture is taken in, so the size has to be set, not hoped for.
- A PUBLIC PAGE CAN HOLD OTHER PEOPLE. A feed of other people's cards is theirs. The picture keeps the cards and loses the names.
- A SITE CAN BE MADE FOR A PHONE AND STILL BE A PICTURE ON A COMPUTER. Spam Radio is a narrow column on black on a big screen, and the picture says so truthfully.
