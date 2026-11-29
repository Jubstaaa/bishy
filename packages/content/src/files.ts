import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

import type { SplitDocument } from './frontmatter'

import { splitFrontMatter } from './frontmatter'
import { documentKinds } from './slugs'

const SRC = import.meta.dirname

export interface ContentFile extends SplitDocument {
    key: string
}

export function readContentFiles(): ContentFile[] {
    return Object.keys(documentKinds).flatMap(kind => {
        const dir = join(SRC, kind)
        if (!existsSync(dir)) {
            return []
        }
        return readdirSync(dir)
            .filter(name => name.endsWith('.mdx'))
            .toSorted()
            .map(name => ({
                key: `${kind}/${name.replace(/\.mdx$/, '')}`,
                ...splitFrontMatter(readFileSync(join(dir, name), 'utf8')),
            }))
    })
}
