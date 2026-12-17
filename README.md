# The Honey Clock Bakery — turn the sun dial, catch 12 frozen lies, accuse the baker

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Abkhas/honey-clock-bakery-spot-20261217/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Abkhas/honey-clock-bakery-spot-20261217/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

**Turn the sun dial to catch 12 frozen lies — or Mayor Brindle
shutters the bakery at dusk.** Two storybook streets hang side by
side: the honest street and the same street forged at dawn. Drag
the big brass sun dial by its red knob and every honest thing
turns in both twins — the sun crosses the sky, a gold ray wedge
sweeps the street, shadows slide, lanterns swing, chimney smoke
drifts, the cat's tail flicks, the clock hands move. A forged lie
was painted at dawn and stays frozen, so turning the dial betrays
it. Click a lie in either street; found lies ring in red, numbered
large, and the giant centre medallion always says how many are LEFT.

Then the second deduction: **accuse one of three named bakers.**
Rosa Marmalade swaps colours, Bram Crumb adds or drops pieces,
Ilse Letter reletters and mirrors. Every exposed lie signs its
maker's hand in the clue log under the twins, and the tally under
each portrait points at one baker. Accusing is priced: **wrong
−45 seconds and −2 lanterns, right +60 seconds** and the bakery
stays open past dusk.

The atlas behind the street: **36 streets × 24 dial stops × 14
mornings = 12,096 plates**, 12 lies a plate, **145,152
differences** across **60 kinds** of lie (20 big anchors × their
signed stamps, counted from the anchor table). `node
tools/verify.mjs` audits every plate: all signatures unique and
the culprit's hand is the plurality on every sampled plate, so
the accusation is a real deduction, not a guess. The codex screen
re-runs the audit live, maps all 36 streets, and asks the riddle
of the day: what has hands but cannot clap?

Wrong clicks cost 8 seconds and the streak; Hint costs 20 seconds
and names one lying object, Blink costs 30 and flashes every lie
gold. One warm storybook material everywhere — cream paper, honey
brass, terracotta ink — across twins, dial, portraits and clue
chips, with large simple shapes a child could read at arm's length.

Play: open `game/index.html` in a desktop browser. Drag the sun
dial (or arrow keys), click lies, keys 1/2/3 for hint/blink/pause,
C for the bakers' codex, N for the next street, R to replay.
No network, no build step.

Source layout: `game/src/catalogue.js` (streets, bakers, anchors,
stamps, plate generator and audit), `game/src/scene.js` (the twin
storybook street, honest motion vs frozen lies), `game/src/dial.js`
(turn the sun dial: brass wheel, sun/moon faces, knob),
`game/src/accusation.js` (accuse the baker, priced),
`game/src/clue-log.js` (the cover clue log naming each lie's kind
and hand), `game/src/codex.js` (codex, atlas, riddle, results),
`game/src/main.js` (hunt, dial drag, tools, timer),
`game/src/style.css`, `tools/verify.mjs`, `main.ts` (dossier).
MIT licensed.
