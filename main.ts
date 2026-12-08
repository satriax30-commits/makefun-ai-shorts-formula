import { mkdirSync, writeFileSync } from "node:fs";

const HOOK =
  "HOOK: alarm 06:00, +$41.20\u2014'My AI farmed while I slept.' ";
const CAPS =
  "CAPS: word-by-word Archivo lower-third, $/times yellow=proof. ";
const BEATS =
  "BEATS: 0-3 alarm, 3-12 02:00/03:30/05:00, 12-18 gas -$3.10, " +
  "18-30 balance 'Tomorrow: sell or stake?' ";
const TAIL = "Veo3+ElevenLabs+CapCut 9:16. NEXT: same 3 locks each ep.";

const ENTRY = HOOK + CAPS + BEATS + TAIL;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
