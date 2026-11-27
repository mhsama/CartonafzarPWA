import { defineConfig } from "@playwright/test"

// Windows WinINET has a local proxy enabled; force Chromium direct for E2E.
process.env.NO_PROXY = "*"
process.env.no_proxy = "*"

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  // One worker avoids hundreds of concurrent localhost sockets on this Windows
  // host, which otherwise exhausts ephemeral ports with ERR_ADDRESS_IN_USE.
  workers: 1,
  retries: 1,
  reporter: "list",
  use: {
    // Fresh port, one worker, and an explicit direct proxy prevent localhost
    // ephemeral-port exhaustion on this Windows host.
    baseURL: "http://127.0.0.1:6220",
    browserName: "chromium",
    serviceWorkers: "block",
    launchOptions: {
      args: [
        "--no-proxy-server",
        "--proxy-server=direct://",
        "--proxy-bypass-list=*",
      ],
      env: { ...process.env, NO_PROXY: "*", no_proxy: "*" },
    },
    trace: "retain-on-failure",
  },
  webServer: {
    // Serve the production bundle built by `npm run verify`: far fewer HTTP requests
    // than the Vite dev module graph.
    command: "npm run preview -- --host 127.0.0.1 --port 6220 --strictPort",
    url: "http://127.0.0.1:6220",
    reuseExistingServer: false,
    timeout: 120_000,
  },
})
