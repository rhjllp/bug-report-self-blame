// Self-Incriminating Bug Lines: The Long Comedy Jam — make.fun entry.
//
// A bug report subject line that convicts its own reporter. The form
// is the joke: "[BUG]" promises a technical complaint, and then every
// clause removes another layer of innocence. The app did not lose the
// password — the reporter is confessing, in the ticket itself, to
// typing it into the group chat, which means the whole team now has
// it and the only remaining bug is the reporter's own judgement.
//
// Keeping it as one subject line matters: a real ticket title has to
// be scanned in a list, so the self-incrimination arrives in a single
// breath with nowhere to hide. The program writes the line to
// /output/entry.txt, checks the gate in code, and verifies the file
// round-trips, so the confession reaches the judge exactly as filed.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const entry =
  "[BUG] App forgot my WiFi password after I typed it into the " +
  "team group chat instead of the login box.";

// Gate: UTF-8 text of 1 to 160 characters, not only white space.
if (entry.length < 1 || entry.length > 160) {
  throw new Error("Entry must be 1-160 chars, got " + entry.length);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only white space");
}
if (entry.indexOf("\n") !== -1) {
  throw new Error("Entry must be a single line");
}
// Subject lines end once: a second full stop would let the reporter
// start a defence, and this ticket is not offering one.
const stops = entry.split(".").length - 1;
if (stops !== 1 || !entry.endsWith(".")) {
  throw new Error("Entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt mismatch");
}
console.log("OK: entry written (" + entry.length + " chars).");
