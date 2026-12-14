import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const glossary = readFileSync(resolve(root, "GLOSSARY.md"), "utf8").replace(/\r\n/g, "\n");
const lines = glossary.split("\n");
const terms = [];
let section = "General";

function cells(line) {
  return line.trim().replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim());
}

function plainText(markdown) {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*/g, "")
    .trim();
}

function detail(markdown) {
  const match = markdown.match(/\[([^\]]+)\]\(([^)]+)\)/);
  return match ? { label: match[1], href: match[2] } : null;
}

for (let index = 0; index < lines.length; index += 1) {
  const heading = lines[index].match(/^##\s+(.+)$/);
  if (heading) {
    section = heading[1];
    continue;
  }

  if (!lines[index].startsWith("|")) continue;
  const headers = cells(lines[index]);
  const lowerHeaders = headers.map((header) => header.toLowerCase());
  const nameIndex = lowerHeaders.findIndex((header) => header === "term" || header === "type of capital or funding");
  const meaningIndex = lowerHeaders.findIndex((header) => header.startsWith("meaning"));
  const exampleIndex = lowerHeaders.indexOf("example");
  const detailsIndex = lowerHeaders.indexOf("details");

  if (nameIndex === -1 || meaningIndex === -1 || !lines[index + 1]?.startsWith("|")) continue;

  index += 2;
  while (index < lines.length && lines[index].startsWith("|")) {
    const row = cells(lines[index]);
    const name = plainText(row[nameIndex] || "");
    const meaning = plainText(row[meaningIndex] || "");

    if (name && meaning) {
      terms.push({
        id: `${section}-${name}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        section,
        name,
        meaning,
        example: exampleIndex >= 0 ? plainText(row[exampleIndex] || "") : "",
        details: detailsIndex >= 0 ? detail(row[detailsIndex] || "") : null,
      });
    }
    index += 1;
  }
  index -= 1;
}

const docs = resolve(root, "docs");
mkdirSync(docs, { recursive: true });
writeFileSync(resolve(docs, "data.json"), JSON.stringify({ generatedAt: new Date().toISOString(), terms }, null, 2) + "\n");
if (existsSync(resolve(root, "reference"))) {
  cpSync(resolve(root, "reference"), resolve(docs, "reference"), { recursive: true });
}

console.log(`Built ${terms.length} glossary terms in docs/data.json`);

