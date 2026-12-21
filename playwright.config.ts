import { defineConfig, devices } from '@playwright/test'

const port = 4173
const url = `http://localhost:${port}`

export default defineConfig({
  testDir: 'e2e',
  use: { baseURL: url },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `npm run build && npm run preview -- --port ${port} --strictPort`,
    url,
    reuseExistingServer: false,
  },
})
