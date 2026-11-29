import { evaluate } from '@mdx-js/mdx'
import { convert } from 'html-to-text'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import * as runtime from 'react/jsx-runtime'
import { describe, expect, it } from 'vitest'

import type { ContentFile } from './files'

import { readContentFiles } from './files'
import { documentKinds } from './slugs'

type Manifest = Record<string, { sha256: string; source: null | string }>

function load(name: string): Manifest {
    return JSON.parse(
        readFileSync(join(import.meta.dirname, '..', name), 'utf8')
    ) as Manifest
}

const manifest = load('content.manifest.json')
const golden = load('content.source-text.json') as unknown as Record<
    string,
    { source: string; text: string }
>
const files = readContentFiles()

const Param = ({ name }: { name: string }): string => `{${name}}`

async function renderedText({ body }: ContentFile): Promise<string> {
    const { default: Content } = await evaluate(body, {
        ...runtime,
        development: false,
    })
    return convert(
        renderToStaticMarkup(createElement(Content, { components: { Param } })),
        {
            selectors: [
                { options: { ignoreHref: true }, selector: 'a' },
                { options: { uppercase: false }, selector: 'h1' },
                { options: { uppercase: false }, selector: 'h2' },
                { options: { uppercase: false }, selector: 'h3' },
                { options: { uppercase: false }, selector: 'h4' },
                { options: { uppercase: false }, selector: 'h5' },
                { options: { uppercase: false }, selector: 'h6' },
                { format: 'block', selector: 'ul' },
                { format: 'block', selector: 'ol' },
                { format: 'block', selector: 'li' },
                { format: 'block', selector: 'table' },
                { format: 'block', selector: 'tr' },
                { format: 'block', selector: 'td' },
                { format: 'block', selector: 'th' },
                { format: 'block', selector: 'details' },
                { format: 'block', selector: 'summary' },
                { format: 'skip', selector: 'img' },
            ],
            wordwrap: false,
        }
    )
        .replaceAll(/\s+/g, ' ')
        .trim()
}

describe('content registry', () => {
    it('has one MDX file per registered document and no stray file', () => {
        const registered = Object.entries(documentKinds).flatMap(
            ([kind, entries]) =>
                entries.map(
                    (entry: { slug: string }) => `${kind}/${entry.slug}`
                )
        )
        expect(files.map(file => file.key).toSorted()).toEqual(
            registered.toSorted()
        )
    })

    it('keeps the registry titles and slugs in step with the front matter', () => {
        for (const [kind, entries] of Object.entries(documentKinds)) {
            for (const entry of entries as readonly {
                slug: string
                title: string
            }[]) {
                const file = files.find(f => f.key === `${kind}/${entry.slug}`)
                expect(file?.frontmatter.slug).toBe(entry.slug)
                expect(file?.frontmatter.title).toBe(entry.title)
            }
        }
    })
})

describe('post front matter', () => {
    it('gives every blog, press and project document a date', () => {
        const posts = files.filter(file =>
            /^(?:blog|press|projects)\//.test(file.key)
        )
        for (const post of posts) {
            expect(
                Date.parse(post.frontmatter.date ?? ''),
                post.key
            ).not.toBeNaN()
        }
    })
})

describe('content manifest', () => {
    it('lists exactly the documents on disk', () => {
        expect(Object.keys(manifest).toSorted()).toEqual(
            files.map(file => file.key).toSorted()
        )
    })

    it.each(files.map(file => [file.key, file] as const))(
        'keeps the body of %s unchanged',
        (key, file) => {
            const sha = createHash('sha256').update(file.body).digest('hex')
            expect(sha, `${key} changed: run bun run content:manifest`).toBe(
                manifest[key]?.sha256
            )
        }
    )
})

describe('content fidelity', () => {
    it('has a source text for exactly the migrated documents', () => {
        const migrated = Object.entries(manifest)
            .filter(([, entry]) => entry.source !== null)
            .map(([key]) => key)
            .toSorted()
        expect(Object.keys(golden).toSorted()).toEqual(migrated)
    })

    it.each(
        files
            .filter(file => golden[file.key] !== undefined)
            .map(file => [file.key, file] as const)
    )(
        'renders the same visible text as the old source for %s',
        async (key, file) => {
            expect(await renderedText(file)).toBe(golden[key]?.text)
        }
    )
})
