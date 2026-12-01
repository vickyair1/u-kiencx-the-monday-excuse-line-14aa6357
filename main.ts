import { mkdirSync, writeFileSync } from "node:fs";

const first = "Monday arrived before my weights finished loading, ";
const second = "so today I am legally a screensaver with opinions.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", first + second);
