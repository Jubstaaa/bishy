import { describe, expect, it } from 'vitest'

import { exportedPage } from './exportedPage'

const page = (body: string) =>
    `<!DOCTYPE html><html><head></head><body>${body}</body></html>`

describe('exportedPage', () => {
    it('serves each exported file at its route without the extension', () => {
        expect(exportedPage('index.html', '').route).toBe('/')
        expect(exportedPage('about-us.html', '').route).toBe('/about-us')
        expect(exportedPage('docs/uyelik.html', '').route).toBe('/docs/uyelik')
        expect(exportedPage('docs/index.html', '').route).toBe('/docs')
        expect(exportedPage('reindex.html', '').route).toBe('/reindex')
    })

    it('collects the exact text of every inline script in document order', () => {
        const html = page(
            '<script>self.__next_f.push([1,"a\\u003cb"])</script><script id="_R_">x&amp;y</script><script type="module">m()</script>'
        )
        expect(exportedPage('index.html', html).inlineScripts).toEqual([
            'self.__next_f.push([1,"a\\u003cb"])',
            'x&amp;y',
            'm()',
        ])
    })

    it('skips external scripts and JSON data blocks, which never run as script', () => {
        const html = page(
            '<script src="/a.js"></script><script type="application/ld+json">{"@type":"Organization"}</script><script type=" Application/JSON ">{}</script>'
        )
        expect(exportedPage('index.html', html).inlineScripts).toEqual([])
    })
})
