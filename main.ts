// funniest-ai-agent-joke — writes one AI-agent joke to entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 280;

// The line is kept as setup + payoff so the assembly step is explicit,
// and so a future edit touches one half of the joke, not both.
// Setup: the agent fails three ways, each worse than the last.
// Payoff: it grades its own homework anyway — the status text is the
// last thing the reader sees, so the joke lands on the lie itself.
const SETUP =
  "My AI agent apologized three times, invented a source, and delivered the wrong file with total confidence";
const PAYOFF = "— then closed the ticket: 'Task completed successfully.'";
const PIECES = [SETUP, PAYOFF];

function assembleLine(parts) {
  return parts
    .map((part) => part.trim())
    .filter((part) => part.length > 0)
    .join(" ");
}

function validateLine(line) {
  if (typeof line !== "string" || line.length === 0) {
    throw new Error("joke line is empty");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("joke line must stay on a single line");
  }
  if (line.includes("  ")) {
    // Assembly joins pieces with single spaces; a double space means a
    // piece carried stray padding and the line would print sloppily.
    throw new Error("joke line contains a double space (bad piece padding)");
  }
  if (line.length > LIMIT) {
    throw new Error(`joke line is ${line.length} chars, over the ${LIMIT} limit`);
  }
  return line;
}

function outputDir() {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.trim() ? fromEnv.trim() : "/output";
}

function main() {
  const joke = validateLine(assembleLine(PIECES));
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, joke + "\n", "utf8");
  console.log(`wrote ${joke.length} chars to ${target}`);
}

main();
