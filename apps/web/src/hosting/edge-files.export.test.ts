import { Window } from 'happy-dom'
import { createHash } from 'node:crypto'
import { globSync } from 'node:fs'
import { join } from 'node:path'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { unstable_startWorker } from 'wrangler'

const ROOT = join(import.meta.dirname, '..', '..')
const ORIGIN = 'http://localhost'
const DATA_BLOCK = 'application/ld+json'
const UNKNOWN_PATH = '/no-such-page'
const POLICY_META = 'meta[http-equiv="Content-Security-Policy"]'
const files = globSync('**/*.html', { cwd: join(ROOT, 'out') }).toSorted()

type ServedResponse = Awaited<ReturnType<Worker['fetch']>>
type Worker = Awaited<ReturnType<typeof unstable_startWorker>>

let worker: Worker

beforeAll(async () => {
    worker = await unstable_startWorker({
        config: join(ROOT, 'wrangler.jsonc'),
        dev: { inspector: false, logLevel: 'none', server: { port: 0 } },
    })
})

afterAll(async () => {
    await worker.dispose()
})

function parsePage(html: string) {
    const document = new new Window().DOMParser().parseFromString(
        html,
        'text/html'
    )
    const policies = [...document.querySelectorAll(POLICY_META)]
    return {
        firstLoader: document.querySelector(`${POLICY_META}, script`),
        inHead: policies.every(meta => meta.parentElement === document.head),
        policies: policies.map(meta => meta.getAttribute('content') ?? ''),
        scripts: [...document.querySelectorAll('script:not([src])')].map(
            script => ({
                text: script.textContent,
                type: script.getAttribute('type') ?? '',
            })
        ),
    }
}

const directives = (policy: string) =>
    policy.split('; ').map(directive => directive.split(' '))

async function served(path: string): Promise<ServedResponse> {
    const response = await worker.fetch(`${ORIGIN}${path}`, {
        redirect: 'manual',
    })
    const location = response.headers.get('location')
    return location === null ? response : worker.fetch(`${ORIGIN}${location}`)
}

const sha256 = (text: string) =>
    `'sha256-${createHash('sha256').update(text).digest('base64')}'`

async function expectEveryInlineScriptAllowed(
    path: string,
    response: ServedResponse
) {
    const header = response.headers.get('content-security-policy') ?? ''
    const page = parsePage(await response.text())
    const scriptSrc =
        directives(page.policies[0] ?? '').find(
            ([name]) => name === 'script-src'
        ) ?? []

    expect(header, path).toContain("frame-ancestors 'none'")
    expect(header, path).not.toContain(',')
    const headerDirectives = directives(header).map(([name]) => name)
    expect(headerDirectives, path).not.toContain('default-src')
    expect(headerDirectives, path).not.toContain('script-src')
    expect(
        response.headers.has('content-security-policy-report-only'),
        path
    ).toBe(false)
    expect(page.policies, path).toHaveLength(1)
    expect(page.inHead, path).toBe(true)
    expect(page.firstLoader?.tagName, path).toBe('META')
    expect(scriptSrc, path).not.toContain("'unsafe-inline'")
    expect(page.scripts.length, path).toBeGreaterThan(0)
    for (const { text, type } of page.scripts) {
        expect([DATA_BLOCK, ''], path).toContain(type)
        if (type === '') {
            expect(scriptSrc, `${path}: ${text.slice(0, 80)}`).toContain(
                sha256(text)
            )
        }
    }
}

describe('the exported site as the asset worker serves it', () => {
    it('has pages to check', () => {
        expect(files).toContain('index.html')
        expect(files).toContain('404.html')
    })

    it.each(files)(
        'allows every executable inline script of %s by hash in its own policy',
        async file => {
            await expectEveryInlineScriptAllowed(file, await served(`/${file}`))
        }
    )

    it('allows the inline scripts of the 404 page served on an unknown path', async () => {
        const response = await served(UNKNOWN_PATH)
        expect(response.status).toBe(404)
        await expectEveryInlineScriptAllowed(UNKNOWN_PATH, response)
    })
})
