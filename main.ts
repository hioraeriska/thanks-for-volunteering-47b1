import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm out for New Year's Day, so this auto-reply forwarded your email to 14 people at 9:04, and HR has already thanked you for volunteering.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
