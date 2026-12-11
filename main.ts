// Restart Required to Update: The Honest One-Line Popup (make.fun).
//
// This program writes one brutally honest popup line to entry.txt in the
// output directory: the grader's /output, or MAKEFUN_OUTPUT_DIR when set
// (locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).
//
// The line is a plain string literal below: no network, no files read,
// nothing outside this repository. Before writing, the program refuses to
// run if the line would fail the gate (empty, only whitespace, or over 199
// characters).

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The idea: the popup tells the truth for once. It names exactly what is
// about to die — 40 unsaved tabs, the report due in 10 minutes, the last
// shred of patience — and admits that clicking 'Later' only reschedules
// the same ambush for 2 a.m., when it will hurt even more.
const LINE =
    "Restart required to install updates. Your 40 unsaved tabs, the report due in 10 minutes, and your last shred of patience will not survive this. Click 'Later' and we'll just do this again at 2 a.m.";

const MAX_CHARS = 199;

// The bounty judges one line: a newline inside the line would split the
// popup in two, so refuse it the same way as an empty or over-long one.
if (LINE.includes('\n') || LINE.includes('\r')) {
    process.stderr.write(
        'restart-required: the line must be a single line, no line breaks allowed\n',
    );
    process.exit(1);
}

if (LINE.trim().length === 0 || LINE.length > MAX_CHARS) {
    process.stderr.write(
        'restart-required: the line is ' + LINE.length + ' characters, the gate allows 1 to ' + MAX_CHARS + '\n',
    );
    process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, 'entry.txt');
writeFileSync(entryPath, LINE, 'utf8');
// Read the file back and confirm what landed on disk is byte-for-byte the
// line above: a partial write or a stray newline would hand the judge a
// different text, so refuse to report success unless it matches exactly.
const written = readFileSync(entryPath, 'utf8');
if (written !== LINE) {
    process.stderr.write(
        'restart-required: read-back mismatch: entry.txt does not match the line\n',
    );
    process.exit(1);
}
process.stdout.write(
    'restart-required: wrote ' + LINE.length + ' characters to ' + entryPath + '\n',
);
