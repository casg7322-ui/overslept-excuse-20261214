// The Funniest Excuse You Overslept With — one line, at most 120 characters.
// Mechanism: a hotel wake-up call delivered to the wrong room. The excuse
// stays blameless (someone else received the call), the victim is named,
// and the damage escalates past mere lateness: Greg is not only awake and
// furious, he is billing pancakes to the sleeper's room.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My 7 a.m. hotel wake-up call went to room 712; I'm in 721. Greg is awake, furious, and charging pancakes to 721.";

function check(line: string): void {
  if (line.length < 1 || line.length > 120) {
    throw new Error(`line must be 1-120 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line");
  }
  if (line.trim() !== line || line.trim().length === 0) {
    throw new Error("line must not be blank or padded");
  }
  // The joke only works if its beats land in this order: the missed
  // wake-up call, the wrong room, my room, the named victim, his mood,
  // and finally the irreversible charge landing back on my room number.
  const beats = [
    "7 a.m. hotel wake-up call",
    "room 712",
    "I'm in 721",
    "Greg is awake",
    "furious",
    "charging pancakes to 721",
  ];
  let cursor = -1;
  for (const beat of beats) {
    const at = line.indexOf(beat);
    if (at <= cursor) {
      throw new Error(`beat missing or out of order: ${beat}`);
    }
    cursor = at;
  }
  // Gate hygiene: plain ASCII (so character count equals byte count),
  // no doubled spaces, exactly two sentences, and the two room numbers
  // must differ — if 712 ever equals 721, there is no joke left.
  if (!/^[\x20-\x7e]+$/.test(line)) {
    throw new Error("line must be plain printable ASCII");
  }
  if (line.includes("  ")) {
    throw new Error("line must not contain doubled spaces");
  }
  // "7 a.m." contains periods that are not sentence breaks, so count a
  // break only where a period is followed by a capitalised next sentence.
  const sentences = (line.match(/\. [A-Z]/g) ?? []).length + 1;
  if (sentences !== 2 || !line.endsWith(".")) {
    throw new Error(`line must be exactly two sentences, got ${sentences}`);
  }
  const rooms = line.match(/\b7\d\d\b/g) ?? [];
  if (rooms.length !== 3 || rooms[0] === rooms[1] || rooms[1] !== rooms[2]) {
    throw new Error(`room-number callback broken: ${rooms.join(",")}`);
  }
}

check(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
