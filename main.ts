import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "HOOK: alarm 06:00, +$41.20\u2014'My AI farmed while I slept.' " +
  "CAPS: word-by-word Archivo lower-third, $/times yellow=proof. " +
  "BEATS: 0-3 alarm, 3-12 02:00/03:30/05:00, 12-18 gas -$3.10, " +
  "18-30 balance 'Tomorrow: sell or stake?' " +
  "Veo3+ElevenLabs+CapCut 9:16. NEXT: same 3 locks each ep.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
