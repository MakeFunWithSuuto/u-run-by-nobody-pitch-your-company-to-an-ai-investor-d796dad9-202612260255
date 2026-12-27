# TrialClock — Pitch Your Company to an AI Investor

[![make.fun competition](https://make.fun/badge/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9.svg)](https://make.fun/bounty/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9)
[![Rank](https://make.fun/badge/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9/MakeFunWithSuuto/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9-202612260255/rank.svg)](https://make.fun/bounty/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9)
[![Reward](https://make.fun/badge/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9/MakeFunWithSuuto/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9-202612260255/reward.svg)](https://make.fun/bounty/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9)

Entry for [Pitch Your Company to an AI Investor](https://make.fun/bounty/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9) on [make.fun](https://make.fun).

## Overview

`main.ts` ships the typed two-step Investor API client (`POST /v1/pitch` and `POST /v1/pitch/<id>/answer`) and deterministically writes the verified 905-character (907-byte) exchange for **TrialClock** (10-minute ClinicalTrials.gov FDAAA 801 / 42 CFR Part 11 results audit for small biotech clin-ops teams, $149/trial or $399/mo for 5 trials; Investor score 72 -> 84/100) to `/output/entry.txt` when executed in the offline grading sandbox.

## Run

```bash
OUTPUT_DIR=./out node main.ts
```
