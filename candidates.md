# Pitch Candidates & Pairwise Duel Log

## Baseline Anchors (5 diverse exchanges)
1. **ColaCheck** (58 -> 84/100, 934B) — TTB COLA craft-brewery label audit. Baseline win rate vs 5 anchors: `0.650`.
2. **UccWatch** (68 -> 80/100, 931B) — UCC-1 debtor-name perfection & 5-year lapse audit for equipment lessors/factors.
3. **SplitMatch** (66 -> 80/100, 970B) — Indie label MLC unmatched mechanical royalty metadata audit.
4. **CamAudit** (71 -> 84/100, 950B) — Commercial lease Q1 CAM reconciliation overcharge audit.
5. **WageLint** (68 -> 71/100, 999B) — Davis-Bacon WH-347 certified payroll pre-submit audit.

## Contender Iterations
- **TrialClock** (pitch #3670, 72 -> 84/100, 907B) — ClinicalTrials.gov FDAAA 801 / 42 CFR Part 11 results audit backed by live 100-trial public v2 API scan. `duel.py` win rate vs 5 anchors: `0.700` (ADOPTED, commit `61971c8`).
- **TagProof** (pitch #3671, 58 -> 71/100, 908B) — Micro-cap SEC EDGAR 10-Q iXBRL extension/DQC audit. Lower Investor score (71).
- **Drawback99** (pitch #3694, 62 -> 72/100, 934B) — CBP 19 USC 1313(j) Section 301 duty drawback matcher. Investor flagged human broker dependency (72).
- **NdcRenew** (pitch #3693, 64 -> 84/100, 975B) — 60-sec FDA 21 CFR 207.57 Blanket No-Changes SPL XML (LOINC 86445-4) generator backed by live 1,000-NDC openFDA scan (279/297 small labelers expiring Dec 31, brand/contract-manufacturer login, refund + unlock ticket for 5-try lockouts).
  - `duel.py` win rate vs 5 anchors: **`0.790`** (5-0 undefeated: ColaCheck 0.75, WageLint 0.85, CamAudit 0.80, SplitMatch 0.80, UccWatch 0.75). **ADOPTED**.
