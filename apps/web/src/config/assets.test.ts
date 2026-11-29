import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { describe, expect, it } from 'vitest'

import {
    type AssetEntry,
    COMMITTED_MANIFEST,
    MAX_COMMITTED_BYTES,
    MAX_DOCUMENT_BYTES,
    maxBytes,
} from './assets'
import heroMedia from './hero-media.json'
import { DEVICES, MEDIA_DIRECTORY } from './heroMedia'

const ROOT = join(import.meta.dirname, '..', '..')
const PUBLIC = join(ROOT, 'public')
const committed = JSON.parse(
    readFileSync(join(ROOT, COMMITTED_MANIFEST), 'utf8')
) as AssetEntry[]
const sha256 = (path: string) =>
    createHash('sha256').update(readFileSync(path)).digest('hex')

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
            expect(sha256(join(PUBLIC, entry.key)), entry.key).toBe(
                entry.sha256
            )
        }
    })

    it('are the only files under public apart from the well-known files and the hero videos', () => {
        const known = new Set(committed.map(entry => entry.key))
        const stray = files(PUBLIC)
            .map(path => relative(PUBLIC, path))
            .filter(
                key =>
                    !known.has(key) &&
                    !key.startsWith('.well-known/') &&
                    key !== '_headers' &&
                    !key.startsWith(`${MEDIA_DIRECTORY}/`)
            )
        expect(stray).toEqual([])
    })

    it('ship long immutable caching for the hero videos through the static assets headers', () => {
        expect(readFileSync(join(PUBLIC, '_headers'), 'utf8')).toBe(
            '/media/*\n  Cache-Control: public, max-age=31536000, immutable\n'
        )
    })

    it('stay below one MiB, or two MiB for the documents under docs', () => {
        expect(maxBytes('images/hero.webp')).toBe(MAX_COMMITTED_BYTES)
        expect(maxBytes('docs/brosur.pdf')).toBe(MAX_DOCUMENT_BYTES)
        for (const entry of committed) {
            expect(entry.size, entry.key).toBeLessThanOrEqual(
                maxBytes(entry.key)
            )
        }
    })

    it('include the logos, store badges, hero posters and icons the pages use', () => {
        for (const key of [
            'images/company-logo.png',
            'images/company-logo.webp',
            'images/hero.webp',
            'images/apple-logo-en.png',
            'images/google-logo-en.png',
            'images/huawei-logo-en.png',
            'images/card.webp',
            'images/cashback.webp',
            'images/cashback_mockup.webp',
            'images/lock.png',
            'images/qr.png',
            'images/vpos-2.jpg',
            'images/pay_with_link_hero.webp',
            'docs/hakem-heyeti-brosur.pdf',
            'docs/internet-sitesinde-alacak-bilgilendirme-metni-.docx',
            'images/sequence/desktop/tr/frame_0.jpg',
            'images/sequence/mobile/tr/frame_0.jpg',
            'apple-touch-icon.png',
            'favicon-96x96.png',
            'web-app-manifest-192x192.png',
            'web-app-manifest-512x512.png',
        ]) {
            expect(existsSync(join(PUBLIC, key)), key).toBe(true)
        }
    })

    it('are all referenced by a page, a component or the metadata', () => {
        const code = [
            join(ROOT, 'src'),
            join(ROOT, 'next.config.ts'),
            join(ROOT, '..', '..', 'packages', 'content', 'src'),
        ]
            .flatMap(path =>
                statSync(path).isDirectory() ? files(path) : [path]
            )
            .filter(
                path =>
                    /\.(?:css|mdx?|tsx?)$/.test(path) &&
                    !/\.test\.tsx?$/.test(path)
            )
            .map(path => readFileSync(path, 'utf8'))
            .join('\n')
        const unused = committed
            .map(entry => entry.key)
            .filter(
                key => !code.includes(`/${key}`) && !code.includes(`'${key}'`)
            )
        expect(unused).toEqual([])
    })
})

describe('hero videos', () => {
    it.each(DEVICES)(
        '%s video matches its recorded hash, is content-addressed and is small',
        device => {
            const entry = heroMedia[device]
            const path = join(PUBLIC, MEDIA_DIRECTORY, entry.file)
            expect(sha256(path)).toBe(entry.sha256)
            expect(entry.file).toContain(entry.sha256.slice(0, 12))
            expect(statSync(path).size).toBe(entry.size)
            expect(entry.size).toBeLessThan(8 * 1024 * 1024)
        }
    )

    it('keeps no stale video next to the current ones', () => {
        const current = new Set(DEVICES.map(device => heroMedia[device].file))
        expect(
            readdirSync(join(PUBLIC, MEDIA_DIRECTORY)).filter(
                name => !current.has(name)
            )
        ).toEqual([])
    })

    it('are built from the frames recorded in the source manifest', () => {
        const frames = JSON.parse(
            readFileSync(join(ROOT, 'hero.frames.json'), 'utf8')
        ) as { key: string; sha256: string }[]
        expect(
            frames.filter(frame => frame.key.startsWith('desktop/tr/'))
        ).toHaveLength(158)
        expect(
            frames.filter(frame => frame.key.startsWith('mobile/tr/'))
        ).toHaveLength(153)
        expect(frames.every(frame => /^[0-9a-f]{64}$/.test(frame.sha256))).toBe(
            true
        )
    })
})
