// Checks the listing files in this repo. Run: node --test scripts/
// Fails if a JSON file is invalid, or if a listing still advertises the
// retired control-plane MCP (https://api.mnemom.ai/mcp) as a connect URL.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

export const root = join(fileURLToPath(import.meta.url), "..", "..");
export const RETIRED = /https:\/\/api\.mnemom\.ai\/mcp(?![A-Za-z0-9_-])/;

export function jsonFiles(dir = root) {
  const out = [];
  for (const name of readdirSync(dir)) {
    if (name === ".git" || name === "node_modules") continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...jsonFiles(p));
    else if (name.endsWith(".json")) out.push(p);
  }
  return out;
}

// Every string value under a "url" key (remotes[].url, etc.).
export function urlsIn(v, acc = []) {
  if (Array.isArray(v)) v.forEach((x) => urlsIn(x, acc));
  else if (v && typeof v === "object")
    for (const [k, x] of Object.entries(v)) {
      if (k === "url" && typeof x === "string") acc.push(x);
      else urlsIn(x, acc);
    }
  return acc;
}

export function load(p) {
  return JSON.parse(readFileSync(p, "utf8"));
}
export const rel = (p) => relative(root, p);
