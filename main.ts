// One Sentence That Fixes Coding Agents
// Entry program: prints one system-prompt line for AI coding agents and
// writes the same line to /output/entry.txt (the make.fun program/v1
// contract). Falls back to a local ./entry.txt when /output is not
// writable, so the line is still produced on a plain dev machine.
//
// The line targets a real failure mode — the broken verification loop:
// an agent that declares work done without ever running the checks for
// its own diff. It closes that loop in one paste-ready instruction.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Never claim done until you run tests and checks for your diff after your final edit and see them pass without weakening or skipping any, or state what could not run.";

// The gate accepts UTF-8 text of 1 to 200 characters, not only whitespace.
const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;
const LOCAL_FALLBACK_PATH = "./entry.txt";

function validateSentence(text: string): void {
  const length = [...text].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function writeEntry(text: string): string {
  try {
    mkdirSync(OUTPUT_DIR, { recursive: true });
    writeFileSync(OUTPUT_PATH, text + "\n", "utf8");
    return OUTPUT_PATH;
  } catch {
    writeFileSync(LOCAL_FALLBACK_PATH, text + "\n", "utf8");
    return LOCAL_FALLBACK_PATH;
  }
}

validateSentence(SENTENCE);
const writtenTo = writeEntry(SENTENCE);
process.stdout.write(SENTENCE + "\n");
process.stderr.write(`wrote entry to ${writtenTo}\n`);
