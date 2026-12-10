import fs from "node:fs";
import path from "node:path";

const map = new Map();
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (/\.(tsx|ts)$/.test(entry.name)) {
      const source = fs.readFileSync(p, "utf8");
      const re = /((?:sm:|md:|lg:|xl:|2xl:)*text-\[(\d+(?:\.\d+)?)px\])/g;
      let match;
      while ((match = re.exec(source))) {
        const variant = match[1].slice(0, match[1].indexOf("text-"));
        const size = Number(match[2]);
        const key = `${variant}|${size}`;
        map.set(key, (map.get(key) ?? 0) + 1);
      }
    }
  }
}
walk("src");
const rows = [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]));
console.log("unique", rows.length);
console.log(rows.map(([key, count]) => `${key} x${count}`).join("\n"));
