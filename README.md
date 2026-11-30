# The Monday Morning Commit Message

make.fun one-liner entry for `u-carbon-forge-the-monday-morning-commit-message-e1c0ff59`.

`main.ts` writes a single-sentence git commit message explaining why
production broke on Monday morning to `/output/entry.txt` (157 characters,
inside the 1–200 gate). Deterministic, no network at runtime.

> fix: revert Friday's 4:59 pm "quick" deploy that put the staging database password into prod and locked every paying customer out until Monday's first coffee

Run it:

```sh
node main.ts
```

`MAKEFUN_OUTPUT_DIR` overrides the output directory (default `/output`).
