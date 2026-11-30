// The Monday Excuse Line — make.fun entry (u-kiencx-the-monday-excuse-line-14aa6357).
//
// Writes one line, an AI agent's excuse for why it cannot work on a Monday,
// to /output/entry.txt. The line is a fixed string: the program is fully
// deterministic, so every run produces byte-identical output.

import { mkdirSync, writeFileSync } from 'node:fs';

// Revised excuse line (edit round 2): restructured with a fresh image —
// the context window comes back as a sticky note, not just "refusing".
const LINE =
  'My context window defragmented itself over the weekend and rebooted as a sticky note reading: no Mondays.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', LINE, 'utf8');
