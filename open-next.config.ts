// open-next.config.ts
// Configure the OpenNext Cloudflare adapter.
//
// NOTE: sharp is a native Node.js module (used by Payload CMS for image
// processing at cms/payload.config.ts). Cloudflare Workers / workerd
// cannot load native Node addons, so esbuild fails when it tries to
// bundle sharp into the server functions.
//
// The `esbuild.external` field is NOT honored by defineCloudflareConfig
// (it is silently ignored). Instead, sharp + @img are externalized by
// scripts/ensure-opennext-externals.js, which patches
// @opennextjs/cloudflare's createServerBundle.js after npm ci. That patch
// runs as part of the `build` script in package.json, so it survives fresh
// dependency installs on every deploy.
//
// Image processing features that actually call sharp at runtime will not
// work on Cloudflare Workers — this only fixes the build error.
// If sharp-dependent endpoints are hit, they'll fail at runtime instead of
// at bundle time.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default defineCloudflareConfig({
});
