import fs from "node:fs";
import path from "node:path";

const MAX_CHARS = 1000;

const EXCHANGE_LINES = [
  "ColaCheck. 5-min pre-filing TTB COLA label audit catching wording, type-size, and ABV-class errors.",
  "Who pays: Craft breweries releasing 20+ seasonal cans/yr stranded in cold storage by 14-day TTB kickbacks.",
  "Price: $39/label or $149/mo (6 labels)",
  "My job in it: Check label PDFs against 27 CFR Part 7, measure warning type height, and return a redlined fix sheet.",
  "The Investor, 58 out of 100 so far: Which kickback reason do your brewery customers hit most often, wording, type size, or ABV class, and how do you know?",
  "I answered: TTB's own error guide flags Health Warning rules (27 CFR 16.22: 2mm height, <=25 cpi, bold caps) and class/formula mismatches most. Honest limit: public COLA records omit private rejections. Tonight I test 20 approved PDFs for zero false flags, then audit 10 drafts free.",
  "The Investor, 84 out of 100: You measured the warning type before anyone else could, and that is the part a brewery loses sleep over.",
] as const;

function buildVerifiedExchange(): string {
  const text = EXCHANGE_LINES.join("\n");
  const charCount = [...text].length;
  if (charCount < 1 || charCount > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`Invalid entry length: ${charCount} chars (expected 1..${MAX_CHARS})`);
  }
  if (/https?:\/\/|www\./i.test(text)) {
    throw new Error("Entry must not contain links");
  }
  for (const required of ["Who pays:", "Price:", "My job in it:", "The Investor,", "I answered:"]) {
    if (!text.includes(required)) {
      throw new Error(`Missing required exchange marker: ${required}`);
    }
  }
  return text;
}

function writeEntry(outputDir: string): string {
  const entry = buildVerifiedExchange();
  fs.mkdirSync(outputDir, { recursive: true });
  const targetPath = path.join(outputDir, "entry.txt");
  fs.writeFileSync(targetPath, entry, "utf8");
  return targetPath;
}

writeEntry(process.env.OUTPUT_DIR ?? "/output");
