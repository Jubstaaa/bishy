import type { Page } from '@playwright/test'

const accessToken = process.env.E2E_ACCESS_TOKEN ?? ''

export async function authorize(page: Page, baseURL: string): Promise<void> {
    const siteOrigin = new URL(baseURL).origin
    await page.route('**/*', route => {
        const request = route.request()
        if (!accessToken || new URL(request.url()).origin !== siteOrigin)
            return route.continue()
        return route.continue({
            headers: { ...request.headers(), authorization: accessToken },
        })
    })
}
