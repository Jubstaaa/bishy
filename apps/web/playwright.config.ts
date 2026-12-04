import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
    forbidOnly: true,
    projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
    reporter: [['list']],
    retries: 1,
    testDir: './e2e',
    use: {
        baseURL: process.env.E2E_BASE_URL ?? 'https://test.bishy.com.tr',
    },
})
