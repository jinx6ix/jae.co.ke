// open-next.config.ts
// Configure the OpenNext Cloudflare adapter esbuild bundling.
//
// sharp is a native Node.js module (used by Payload CMS for image
// processing at cms/payload.config.ts). Cloudflare Workers / workerd
// cannot load native Node addons, so esbuild fails when it tries to
// bundle sharp into the server functions. Marking it as external
// excludes it from the bundle and unblocks the deploy.
//
// Image processing features that actually call sharp at runtime will
// not work on Cloudflare Workers — this only fixes the build error.
// If sharp-dependent endpoints are hit, they'll fail at runtime
// instead of at bundle time.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// sharp is a native Node.js module (used by Payload CMS for image
// processing). Cloudflare Workers / workerd cannot load native Node
// addons, so esbuild must exclude it from the bundle.
export default defineCloudflareConfig({
  esbuild: {
    external: ["sharp"],
  },
});
