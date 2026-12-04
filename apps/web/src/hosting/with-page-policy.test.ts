import { decodeHTML } from 'entities'
import { describe, expect, it } from 'vitest'

import { withPagePolicy } from './with-page-policy'

const CHARSET = '<meta charSet="utf-8"/>'
const page = (head: string, body = '') =>
    `<!DOCTYPE html><html><head>${head}</head><body>${body}</body></html>`
const listScripts = (scripts: string[]) => JSON.stringify(scripts)
const policyOf = (html: string) =>
    JSON.parse(
        decodeHTML(/http-equiv="[^"]+" content="([^"]*)"/.exec(html)?.[1] ?? '')
    ) as unknown

describe('withPagePolicy', () => {
    it('puts the policy right after the charset, before anything that loads', () => {
        const html = page(`${CHARSET}<link rel="stylesheet" href="/a.css"/>`)
        expect(withPagePolicy(html, () => "default-src 'self'")).toBe(
            page(
                `${CHARSET}<meta http-equiv="Content-Security-Policy" content="default-src 'self'"/><link rel="stylesheet" href="/a.css"/>`
            )
        )
    })

    it('hands over the exact text of every inline script in document order', () => {
        const html = page(
            `${CHARSET}<script id="_R_">x&amp;y</script>`,
            '<script>self.__next_f.push([1,"a\\u003cb"])</script><script type="module">m()</script>'
        )
        expect(policyOf(withPagePolicy(html, listScripts))).toEqual([
            'x&amp;y',
            'self.__next_f.push([1,"a\\u003cb"])',
            'm()',
        ])
    })

    it('skips external scripts and JSON data blocks, which never run as script', () => {
        const html = page(
            CHARSET,
            '<script src="/a.js"></script><script type="application/ld+json">{"@type":"Organization"}</script><script type=" Application/JSON ">{}</script>'
        )
        expect(policyOf(withPagePolicy(html, listScripts))).toEqual([])
    })

    it('leaves every other byte of the page as it was', () => {
        const html = page(CHARSET, '<p title="a &amp; b">ç</p>')
        const result = withPagePolicy(html, () => 'p')
        expect(
            result.replace(
                '<meta http-equiv="Content-Security-Policy" content="p"/>',
                ''
            )
        ).toBe(html)
    })

    it('refuses a page it cannot protect or has already protected', () => {
        const policy = () => 'p'
        expect(() => withPagePolicy(page(''), policy)).toThrow(/charset/)
        expect(() =>
            withPagePolicy(page(`<script>early()</script>${CHARSET}`), policy)
        ).toThrow(/before/)
        expect(() =>
            withPagePolicy(withPagePolicy(page(CHARSET), policy), policy)
        ).toThrow(/already/)
    })
})
