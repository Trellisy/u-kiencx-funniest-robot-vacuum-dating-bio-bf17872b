import { mkdirSync, writeFileSync } from "node:fs";

// Funniest Robot Vacuum Dating Bio — one line, 1–160 characters.
// The joke is built for this machine: crumbs, the dock, and the one sock
// it ate. The twist lands on the last clause.
const LINE =
  "Swipe right if you like a partner who always comes back, cleans up after himself, and only eats the one sock you actually liked.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
