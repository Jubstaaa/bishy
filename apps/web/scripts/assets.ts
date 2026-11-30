import { createHash } from 'node:crypto'
import {
    copyFileSync,
    mkdirSync,
    readdirSync,
    readFileSync,
    statSync,
    writeFileSync,
} from 'node:fs'
import { dirname, extname, join, relative, resolve } from 'node:path'

import {
    type AssetEntry,
    COMMITTED_MANIFEST,
    maxBytes,
} from '../src/hosting/assets'

const ROOT = resolve(import.meta.dirname, '..')
const PUBLIC = join(ROOT, 'public')
const CODE_ROOTS = ['src', 'next.config.ts', '../../packages/content/src']
const CONTENT_TYPES: Record<string, string> = {
    '.docx':
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    '.jpg': 'image/jpeg',
    '.mp3': 'audio/mpeg',
    '.pdf': 'application/pdf',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
    '.wav': 'audio/wav',
    '.webp': 'image/webp',
}

function codeText(): string {
    const roots = CODE_ROOTS.map(root => join(ROOT, root))
    return roots
        .flatMap(root => (statSync(root).isDirectory() ? list(root) : [root]))
        .filter(
            path =>
                /\.(?:css|mdx?|tsx?)$/.test(path) &&
                !path.endsWith('.test.ts') &&
                !path.endsWith('.test.tsx')
        )
        .map(path => readFileSync(path, 'utf8'))
        .join('\n')
}

function describe(path: string, key: string): AssetEntry {
    const bytes = readFileSync(path)
    return {
        contentType: CONTENT_TYPES[extname(path)] ?? 'application/octet-stream',
        key,
        sha256: createHash('sha256').update(bytes).digest('hex'),
        size: bytes.byteLength,
    }
}

function list(directory: string): string[] {
    return readdirSync(directory, { recursive: true, withFileTypes: true })
        .filter(entry => entry.isFile())
        .map(entry => join(entry.parentPath, entry.name))
}

function referenced(key: string, code: string): boolean {
    return code.includes(`/${key}`) || code.includes(`'${key}'`)
}

function sync(source: string): void {
    const code = codeText()
    const committed: AssetEntry[] = []
    const skipped: string[] = []
    for (const path of list(source)) {
        const key = relative(source, path).replaceAll('\\', '/')
        if (!referenced(key, code)) {
            continue
        }
        const entry = describe(path, key)
        if (entry.size > maxBytes(key)) {
            skipped.push(key)
        } else {
            const target = join(PUBLIC, key)
            mkdirSync(dirname(target), { recursive: true })
            copyFileSync(path, target)
            committed.push(entry)
        }
    }
    write(join(ROOT, COMMITTED_MANIFEST), committed)
    console.log(`${committed.length} files copied`)
    if (skipped.length > 0) {
        throw new Error(
            `Over the size limit, not copied: ${skipped.join(', ')}`
        )
    }
}

function write(path: string, entries: AssetEntry[]): void {
    entries.sort((a, b) => a.key.localeCompare(b.key))
    writeFileSync(path, `${JSON.stringify(entries, null, 4)}\n`)
}

const [command, source] = process.argv.slice(2)
if (command !== 'sync' || source === undefined) {
    throw new Error('Usage: assets.ts sync <old public dir>')
}
sync(resolve(source))
