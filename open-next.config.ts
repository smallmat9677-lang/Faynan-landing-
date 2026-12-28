import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page is built ahead of time, so the built files are all the cache the site needs.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  // Sends built pages without starting the Next.js server
  enableCacheInterception: true,
});
