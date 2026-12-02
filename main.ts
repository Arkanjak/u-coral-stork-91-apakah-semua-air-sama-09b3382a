import { writeFileSync } from "node:fs";
import { join } from "node:path";
const line = "Semua air sama-sama H2O, bedanya yang satu diteguk, yang satu ditagih PDAM.";
writeFileSync(join(import.meta.dirname, "entry.txt"), line + "\n");
console.log(line);
