// SPDX-License-Identifier: MIT
// One Line, 2027: The Bold Bitcoin and AI Call
// Entry program: writes a single bold, checkable 2027 prediction about
// Bitcoin and AI to $MAKEFUN_OUTPUT_DIR/entry.txt (the grader's /output).
// Fully deterministic: no network, no clock, no randomness — the same
// bytes on every run.
//
// The program deliberately never changes permissions on anything it did
// not create: in the grader the output directory is a mount point owned
// by another uid, so chmod on it fails EPERM and kills the run (exit 1)
// before any file is written. mkdirSync (recursive) is a no-op when the
// directory already exists, and writeFileSync creates entry.txt with the
// right mode itself, so no chmod is needed at all.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: 145 characters, 147 bytes of UTF-8. It names Bitcoin, AI and
// 2027 together and commits to checkable numbers: $150,000 before
// 30 June 2027, and AI agents settling $1B a day on-chain. The anchor is
// the December 2026 crash — Bitcoin fell from ~$59,000 to a $40,832.87
// low on 5 December after $2.64B of liquidations — framed as the last
// cheap Bitcoin ever, which the 2027 reader can call right or wrong.
const ENTRY =
  "Bitcoin tops $150,000 before 30 June 2027 as AI agents settle $1B a day on-chain — the December crash to $40,832 was the last cheap Bitcoin ever.";

// Self-check against the competition gate: 1 to 180 characters, not only
// whitespace. A broken entry must fail loudly here, never ship silently.
if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.trim().length === 0) {
  throw new Error(`entry violates the 1-180 character gate: ${ENTRY.length} chars`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Create the directory only if it is missing. When it already exists
// (the grader mounts /output), recursive mkdir is a harmless no-op and
// never touches the directory's ownership or permissions.
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
// writeFileSync's mode applies when the file is created, which is all
// this program needs; it never chmods the file or its parent directory.
writeFileSync(target, ENTRY, { encoding: "utf8", mode: 0o644 });
