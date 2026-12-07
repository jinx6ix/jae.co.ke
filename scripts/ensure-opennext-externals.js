#!/usr/bin/env node
// Patch @opennextjs/cloudflare's createServerBundle.js to mark sharp as external.
//
// Cloudflare Workers / workerd cannot load native Node addons, so esbuild must
// exclude sharp from the server function bundle. Without this, esbuild fails
// with "Could not resolve 'sharp-<hash>'" (sharp's lazy-loaded native binding).
//
// This runs after `npm ci` (fresh node_modules) on every build, so it survives
// dependency reinstalls.
import fs from "fs";
import path from "path";

const target = path.join(
  "node_modules",
  "@opennextjs",
  "cloudflare",
  "dist",
  "cli",
  "build",
  "open-next",
  "createServerBundle.js"
);

if (!fs.existsSync(target)) {
  console.error(`Target not found: ${target}`);
  process.exit(1);
}

let content = fs.readFileSync(target, "utf8");
const old = 'external: ["./middleware.mjs"]';
const neo = 'external: ["./middleware.mjs", "sharp", "@img", /^sharp-.*/, /^@img\\/sharp-.*/]';

if (content.includes(neo)) {
  console.log("Already patched.");
  process.exit(0);
}

if (!content.includes(old)) {
  console.error(`Pattern not found: ${old}`);
  process.exit(1);
}

content = content.replace(old, neo);
fs.writeFileSync(target, content);
console.log("Patched createServerBundle.js to externalize sharp and @img.");
