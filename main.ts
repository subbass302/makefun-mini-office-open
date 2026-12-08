// Entry for "The Office One-Liner Open" (make.fun Mini).
// Writes one line (98 chars) to /output/entry.txt: the meeting about meetings.
import { mkdirSync, writeFileSync } from "node:fs";

const OFFICE_OPEN_LINE = `We replaced "this meeting could have been an email" with a weekly meeting about reducing meetings.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", OFFICE_OPEN_LINE, "utf8");
