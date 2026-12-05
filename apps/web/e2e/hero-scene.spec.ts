import { expect, test } from '@playwright/test'

import { authorize } from './authorize'

test.use({
    launchOptions: {
        args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
    },
})

test('the home hero swaps the card photo for the 3D card after the first pointer move', async ({
    baseURL,
    page,
}) => {
    await authorize(page, baseURL ?? '')
    await page.goto('/')
    await page.mouse.move(400, 300)
    await expect(page.locator('[data-scene="ready"] canvas')).toBeVisible({
        timeout: 20_000,
    })
})
