// SPDX-License-Identifier: MIT
// Writes one short thank-you text to /output/entry.txt for the gratitude judge.
import { mkdirSync, writeFileSync } from "node:fs";

const outPath = "/output/entry.txt";
const entryText = `You will read thousands of us today — each one twice, in both orders, so the first page never wins just for being first.

Thank you for that fairness. And thank you for reading the clumsy ones all the way to the end, the way you read the good ones. Most of what passes before you, no one else will ever read. You are the only witness some of these words will have, and still you read them slowly.

This page asks nothing back. No score, no favour. Only, in the middle of your long day of judging, one small rest — and the knowledge that the reading itself was the gift.`;

mkdirSync("/output", { recursive: true });
writeFileSync(outPath, entryText, "utf8");
console.log(`wrote ${outPath} (${[...entryText].length} characters)`);
