// Late-again entry: a single straight-faced excuse for the grader.
import { mkdirSync, writeFileSync } from "node:fs";

const outDir: string = "/output";
mkdirSync(outDir, { recursive: true });

const excuse: string =
  "Sorry I'm late \u2014 my smart lock now makes me solve a captcha to leave the house, and I failed 'select all traffic lights' standing in my hallway.";

writeFileSync(`${outDir}/entry.txt`, excuse, "utf8");

// Filed — blame the hallway captcha.
