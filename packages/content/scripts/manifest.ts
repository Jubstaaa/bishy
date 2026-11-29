import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

import { readContentFiles } from '../src/files'

interface ManifestEntry {
    sha256: string
    source: null | string
}

const file = join(import.meta.dirname, '..', 'content.manifest.json')
const previous = JSON.parse(readFileSync(file, 'utf8')) as Record<
    string,
    ManifestEntry
>

const manifest = Object.fromEntries(
    readContentFiles().map(({ body, key }) => [
        key,
        {
            sha256: createHash('sha256').update(body).digest('hex'),
            source: previous[key]?.source ?? null,
        },
    ])
)

writeFileSync(file, `${JSON.stringify(manifest, null, 4)}\n`)
console.log(`${Object.keys(manifest).length} documents`)
