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
let patched = false;

// Patch 1: external array — strings only (this esbuild version rejects RegExp)
const oldExternal = 'external: ["./middleware.mjs"]';
const newExternal = 'external: ["./middleware.mjs", "sharp", "@img"]';

if (content.includes(newExternal)) {
  // Already patched
} else if (content.includes(oldExternal)) {
  content = content.replace(oldExternal, newExternal);
  patched = true;
} else {
  console.error(`Pattern not found: ${oldExternal}`);
  process.exit(1);
}

// Patch 2: add sharp-external esbuild plugin with onResolve for sharp-* / @img/sharp-*
// esbuild's `external` only accepts strings in this version, so we use a plugin
// to pattern-match sharp native binding packages (sharp-<hash>, @img/sharp-*)
const pluginCode = `        // Externalize sharp native binding packages (sharp-<hash>, @img/sharp-*)
        // Cloudflare Workers / workerd cannot load native Node addons
        {
            name: "opennext-sharp-external",
            setup(build) {
                build.onResolve({ filter: /^sharp-.*/ }, () => ({ external: true }));
                build.onResolve({ filter: /^@img\\/sharp-.*/ }, () => ({ external: true }));
            },
        },
`;

const oldPluginsEnd = `        openNextEdgePlugins({
            nextDir: path.join(options.appBuildOutputPath, ".next"),
            isInCloudflare: true,
        }),
    ];`;

const newPluginsEnd = `        openNextEdgePlugins({
            nextDir: path.join(options.appBuildOutputPath, ".next"),
            isInCloudflare: true,
        }),
${pluginCode}    ];`;

if (content.includes(`name: "opennext-sharp-external"`)) {
  // Plugin already present
} else if (content.includes(oldPluginsEnd)) {
  content = content.replace(oldPluginsEnd, newPluginsEnd);
  patched = true;
} else {
  console.error(`Plugin anchor not found`);
  process.exit(1);
}

if (!patched) {
  console.log("Already patched.");
  process.exit(0);
}

fs.writeFileSync(target, content);
console.log(
  "Patched createServerBundle.js: externalized sharp/@img + added onResolve plugin for sharp-* bindings."
);
