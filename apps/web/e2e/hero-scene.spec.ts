import { expect, test } from '@playwright/test'

import { authorize } from './authorize'

test.use({
    launchOptions: {
        args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
    },
})

test('the home keeps its still phone when WebGL is drawn by a software rasteriser', async ({
    baseURL,
    page,
}) => {
    await authorize(page, baseURL ?? '')
    await page.goto('/')
    await page.mouse.move(400, 300)
    await expect(page.locator('[data-scene="still"]')).toBeAttached({
        timeout: 20_000,
    })
    await expect(page.locator('canvas')).toHaveCount(0)
})
