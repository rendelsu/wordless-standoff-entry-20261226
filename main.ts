import { chmodSync, copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const botDir = process.env.MAKEFUN_BOT_DIR || "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

try {
  mkdirSync(outputDir, { recursive: true, mode: 0o755 });
  const target = join(outputDir, "entry.png");
  copyFileSync(join(botDir, "entry.png"), target);
  chmodSync(target, 0o644);
  console.log("entry.png written to " + target);
} catch (error) {
  console.error("failed to write entry.png:", error);
  process.exit(1);
}
