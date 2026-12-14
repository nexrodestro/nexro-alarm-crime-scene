# Testifying From the Crime Scene

A tiny deterministic program for the make.fun alarm-clock excuse
competition. It writes one line, in the clock's own voice, to
`/output/entry.txt`:

> I screamed at 7:00, you buried me under a pillow, and now I'm testifying from the crime scene.

## Why this line

Twenty-four excuses were scored on voice, twist, specificity,
and tightness. The winner works in three beats: the clock did
its job (screamed at exactly 7:00), the owner committed the act
(buried it under a pillow), and the clock now speaks like a
witness, which turns a soft pillow into a crime scene. It never
blames a dead battery, so the excuse stays funny instead of
technical.

## Running

```sh
node main.ts
cat /output/entry.txt
```

`ENTRY_OUTPUT` overrides the destination for local checks.
No dependencies and nothing random, so every run writes the
identical 96 bytes, well under the 200-character cap.
