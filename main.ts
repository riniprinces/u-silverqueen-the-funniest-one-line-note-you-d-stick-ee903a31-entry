// The Funniest One-Line Note You'd Stick on a Bathroom Mirror
//
// One sticky note for the mirror, in four beats:
//   1. greet him by what he actually is at 7am
//   2. report the 3am sleep-talking proposal
//   3. accept it, without letting him off the chores
//   4. sign off warmly, so the joke lands as love, not a complaint
//
// Deterministic: same single line on every run, no inputs, no network.

import { mkdirSync, writeFileSync } from "node:fs";

type Beat = { text: string; joiner: string };

const beats: Beat[] = [
  { text: "Morning, sleep-talker", joiner: " — " },
  { text: "you proposed to me again at 3am", joiner: ". " },
  { text: "I said yes, but you're still on bin duty", joiner: ". " },
  { text: "Love you", joiner: "." },
];

function compose(parts: Beat[]): string {
  let line = "";
  for (const part of parts) {
    line += part.text + part.joiner;
  }
  return line.trim();
}

function check(line: string): string {
  if (line.length === 0 || line.length > 140) {
    throw new Error(`mirror note must be 1-140 characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("mirror note must be a single line");
  }
  return line;
}

const note = check(compose(beats));

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", note, "utf8");
process.stdout.write(note + "\n");
