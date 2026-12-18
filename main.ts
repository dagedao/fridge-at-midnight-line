// The fridge at midnight: hope, then pickle-blaming.
// It never restocks itself, and the pickles are not cake. They know.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "At midnight I open the fridge hoping it restocked itself, then stand there blaming the pickles for not being cake.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(text);
