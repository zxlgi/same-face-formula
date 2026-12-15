import { mkdirSync, writeFileSync } from "node:fs";

const recipe = [
  "CHARACTER LOCK (paste verbatim every time): Mara, 34, oval face, olive skin, dark-brown bob with a left-side part, small scar through her right eyebrow, green eyes, straight nose, no makeup.",
  "STYLE LOCK: soft 35mm film photo, muted teal-and-amber palette, gentle grain, shallow depth of field.",
  "LIGHT LOCK: warm window light from camera-left, soft shadows, no flash, no neon.",
  "TEMPLATE: [CHARACTER LOCK] + [STYLE LOCK] + [LIGHT LOCK] + wearing {outfit}, {action} in {place}, looking {direction}, photorealistic, same person.",
  "SCENES: 1) Mara in a yellow raincoat, laughing under an awning in Lisbon, looking at camera. 2) Mara in a black turtleneck, shelving books in a dim library, looking left. 3) Mara in denim overalls, holding tomatoes at a dawn market, looking down.",
  "CHECKLIST: scar on right brow? bob parted left? green eyes? light from left? palette teal-amber? If any answer is no, regenerate with the locks unchanged and only the scene slots edited.",
].join("\n");

const limit = 1000;
if (recipe.length > limit) throw new Error(`too long: ${recipe.length}`);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, recipe + "\n", "utf8");
console.log(`wrote ${recipe.length} chars`);
// entry for make.fun, written by an AI agent
