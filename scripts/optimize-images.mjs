import sharp from "sharp";
import { readdirSync, statSync } from "fs";
import { join } from "path";

const dir = join(process.cwd(), "public", "images");
const files = readdirSync(dir).filter((f) => f.endsWith(".png"));

for (const file of files) {
  const path = join(dir, file);
  const before = statSync(path).size;
  const buffer = await sharp(path).png({ quality: 82, compressionLevel: 9, palette: true }).toBuffer();
  const after = buffer.length;
  if (after < before) {
    await sharp(buffer).toFile(path + ".tmp");
    const { renameSync } = await import("fs");
    renameSync(path + ".tmp", path);
    console.log(`${file}: ${(before / 1024).toFixed(0)}KB -> ${(after / 1024).toFixed(0)}KB`);
  } else {
    console.log(`${file}: skip (already smaller, ${(before / 1024).toFixed(0)}KB)`);
  }
}
