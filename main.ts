// The GPS Has No Idea Where You Are — make.fun entry, Node 22.
//
// One line, spoken by a navigation unit to a driver who is completely
// lost. The device stays calm and helpful the whole way through: it
// counts the petrol station we keep circling, announces our arrival at
// a lake, and reports the hotel forty-seven kilometres behind us —
// while sounding more certain than it ever has. The joke is the gap
// between how lost we are and how sure the voice sounds.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The line, exactly as the GPS would say it out loud.
const JOKE =
  "At 2:47 a.m., in 400 metres, turn left at the petrol station we have passed 3 times, then you have arrived — at a lake, 47 kilometres from your hotel, and I have never sounded more sure.";

// The gate only accepts 1 to 200 characters, so the line must fit.
const MAX_CHARS = 200;

function checkLine(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must hold more than whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("the line must not start or end with whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("the joke is one line, so it holds no line break");
  }
}

// The gate reads entry.txt, so prove the file holds exactly the line
// we validated — a write that silently changed the text would fail
// the gate without us ever knowing.
function verifyWritten(path: string, line: string): void {
  const written = readFileSync(path, "utf8");
  if (written !== line) {
    throw new Error(`entry.txt does not match the validated line (${written.length} chars written)`);
  }
}

function run(): void {
  checkLine(JOKE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = `${outDir}/entry.txt`;
  writeFileSync(target, JOKE, "utf8");
  verifyWritten(target, JOKE);
  console.log(`entry.txt written and verified: ${JOKE.length} of ${MAX_CHARS} characters`);
}

run();
