import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { describe, expect, it } from 'vitest'

import {
    type AssetEntry,
    assetUrl,
    COMMITTED_MANIFEST,
    MAX_COMMITTED_BYTES,
    REMOTE_MANIFEST,
    SEQUENCE_FRAMES,
    SEQUENCE_PREFIX,
    sequenceKey,
} from './assets'

const ROOT = join(import.meta.dirname, '..', '..')
const PUBLIC = join(ROOT, 'public')
const read = (name: string) =>
    JSON.parse(readFileSync(join(ROOT, name), 'utf8')) as AssetEntry[]
const committed = read(COMMITTED_MANIFEST)
const remote = read(REMOTE_MANIFEST)

function files(directory: string): string[] {
    return readdirSync(directory).flatMap(name => {
        const path = join(directory, name)
        return statSync(path).isDirectory() ? files(path) : [path]
    })
}

describe('committed assets', () => {
    it('are byte-identical to the originals recorded in the manifest', () => {
        for (const entry of committed) {
            const bytes = readFileSync(join(PUBLIC, entry.key))
            expect(bytes.byteLength, entry.key).toBe(entry.size)
            expect(
                createHash('sha256').update(bytes).digest('hex'),
                entry.key
            ).toBe(entry.sha256)
        }
    })

    it('are the only assets under public apart from the well-known files', () => {
        const known = new Set(committed.map(entry => entry.key))
        const stray = files(PUBLIC)
            .map(path => relative(PUBLIC, path))
            .filter(key => !known.has(key) && !key.startsWith('.well-known/'))
        expect(stray).toEqual([])
    })

    it('stay below the size that belongs in R2', () => {
        for (const entry of committed) {
            expect(entry.size, entry.key).toBeLessThanOrEqual(
                MAX_COMMITTED_BYTES
            )
            expect(entry.key.startsWith(SEQUENCE_PREFIX)).toBe(false)
        }
    })

    it('include the logos, store badges and icons the pages use', () => {
        for (const key of [
            'images/company-logo.png',
            'images/hero.webp',
            'images/apple-logo-tr.png',
            'images/google-logo-tr.png',
            'apple-touch-icon.png',
            'favicon-96x96.png',
            'web-app-manifest-192x192.png',
            'web-app-manifest-512x512.png',
        ]) {
            expect(existsSync(join(PUBLIC, key)), key).toBe(true)
        }
    })
})

describe('remote assets', () => {
    const keys = new Set(remote.map(entry => entry.key))

    it('keep every hero frame of both devices and both locales', () => {
        for (const locale of ['en', 'tr']) {
            for (const device of ['desktop', 'mobile'] as const) {
                for (
                    let index = 0;
                    index < SEQUENCE_FRAMES[device];
                    index += 1
                ) {
                    const key = sequenceKey(device, index).replace(
                        '/tr/',
                        `/${locale}/`
                    )
                    expect(keys.has(key), key).toBe(true)
                }
            }
        }
    })

    it('hold every file over the limit and none that is already committed', () => {
        const local = new Set(committed.map(entry => entry.key))
        for (const entry of remote) {
            expect(local.has(entry.key), entry.key).toBe(false)
            expect(entry.sha256).toMatch(/^[0-9a-f]{64}$/)
        }
        expect(
            remote
                .filter(entry => !entry.key.startsWith(SEQUENCE_PREFIX))
                .every(entry => entry.size > MAX_COMMITTED_BYTES)
        ).toBe(true)
    })

    it('builds urls on the configured asset host', () => {
        expect(assetUrl('https://assets.bishy.com.tr/', 'images/a.jpg')).toBe(
            'https://assets.bishy.com.tr/images/a.jpg'
        )
    })
})
