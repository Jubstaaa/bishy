import { expect, type Page, type Request, test } from '@playwright/test'

const accessToken = process.env.E2E_ACCESS_TOKEN ?? ''

const isPixelEvent = (request: Request, event: string) => {
    const url = new URL(request.url())
    return (
        url.hostname.endsWith('facebook.com') &&
        url.pathname.startsWith('/tr') &&
        url.searchParams.get('ev') === event
    )
}

async function openSite(page: Page, baseURL: string) {
    const siteOrigin = new URL(baseURL).origin
    await page.route('**/*', route => {
        const request = route.request()
        if (!accessToken || new URL(request.url()).origin !== siteOrigin)
            return route.continue()
        return route.continue({
            headers: { ...request.headers(), authorization: accessToken },
        })
    })
    await page.route(/facebook\.com\/tr/, route => route.abort())
    await page.goto('/')
}

test('accepting cookies sends a Meta pixel PageView, stopped before it reaches Meta because the test site uses the live pixel', async ({
    baseURL,
    page,
}) => {
    await openSite(page, baseURL ?? '')
    const pageView = page.waitForRequest(request =>
        isPixelEvent(request, 'PageView')
    )
    await page.getByRole('button', { name: 'Kabul et' }).click()
    expect(isPixelEvent(await pageView, 'PageView')).toBe(true)
})

test('declining cookies loads no Meta pixel at all', async ({
    baseURL,
    page,
}) => {
    const pixelRequests: string[] = []
    page.on('request', request => {
        if (/facebook\.(?:com|net)/.test(request.url()))
            pixelRequests.push(request.url())
    })
    await openSite(page, baseURL ?? '')
    await page.getByRole('button', { name: 'Reddet' }).click()
    await page.reload()
    await page.waitForLoadState('networkidle')
    expect(pixelRequests).toEqual([])
})
