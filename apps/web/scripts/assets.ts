import { execFileSync } from 'node:child_process'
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
    MAX_COMMITTED_BYTES,
    REMOTE_MANIFEST,
    SEQUENCE_PREFIX,
} from '../src/config/assets'

const ROOT = resolve(import.meta.dirname, '..')
const PUBLIC = join(ROOT, 'public')
const SKIPPED = new Set([
    '_headers',
    'OneSignalSDKWorker.js',
    'site.webmanifest',
])
const SKIPPED_DIRECTORIES = ['fonts/']
const BUCKETS = { dev: 'bishy-assets-dev', production: 'bishy-assets' } as const
const CONTENT_TYPES: Record<string, string> = {
    '.docx':
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    '.jpg': 'image/jpeg',
    '.mp3': 'audio/mpeg',
    '.pdf': 'application/pdf',
    '.png': 'image/png',
    '.wav': 'audio/wav',
    '.webp': 'image/webp',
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
    return readdirSync(directory).flatMap(name => {
        const path = join(directory, name)
        return statSync(path).isDirectory() ? list(path) : [path]
    })
}

function sync(source: string): void {
    const committed: AssetEntry[] = []
    const remote: AssetEntry[] = []
    for (const path of list(source)) {
        const key = relative(source, path).replaceAll('\\', '/')
        if (
            SKIPPED.has(key) ||
            SKIPPED_DIRECTORIES.some(prefix => key.startsWith(prefix))
        ) {
            continue
        }
        const entry = describe(path, key)
        if (
            key.startsWith(SEQUENCE_PREFIX) ||
            entry.size > MAX_COMMITTED_BYTES
        ) {
            remote.push(entry)
        } else {
            const target = join(PUBLIC, key)
            mkdirSync(dirname(target), { recursive: true })
            copyFileSync(path, target)
            committed.push(entry)
        }
    }
    write(join(ROOT, COMMITTED_MANIFEST), committed)
    write(join(ROOT, REMOTE_MANIFEST), remote)
    console.log(
        `${committed.length} files copied, ${remote.length} left for R2`
    )
}

function upload(source: string, environment: keyof typeof BUCKETS): void {
    const remote = JSON.parse(
        readFileSync(join(ROOT, REMOTE_MANIFEST), 'utf8')
    ) as AssetEntry[]
    for (const entry of remote) {
        const actual = describe(join(source, entry.key), entry.key)
        if (actual.sha256 !== entry.sha256) {
            throw new Error(
                `${entry.key} differs from the manifest; refusing to upload`
            )
        }
    }
    for (const entry of remote) {
        execFileSync(
            'bunx',
            [
                'wrangler',
                'r2',
                'object',
                'put',
                `${BUCKETS[environment]}/${entry.key}`,
                '--file',
                join(source, entry.key),
                '--content-type',
                entry.contentType,
                '--cache-control',
                'public, max-age=31536000',
                '--remote',
            ],
            { stdio: 'inherit' }
        )
    }
    console.log(`${remote.length} objects uploaded to ${BUCKETS[environment]}`)
}

function write(path: string, entries: AssetEntry[]): void {
    entries.sort((a, b) => a.key.localeCompare(b.key))
    writeFileSync(path, `${JSON.stringify(entries, null, 4)}\n`)
}

const [command, source, environment] = process.argv.slice(2)
if (source === undefined) {
    throw new Error(
        'Usage: assets.ts sync <old public dir> | upload <old public dir> <dev|production>'
    )
}
if (command === 'sync') {
    sync(resolve(source))
} else if (
    command === 'upload' &&
    (environment === 'dev' || environment === 'production')
) {
    upload(resolve(source), environment)
} else {
    throw new Error(
        'Usage: assets.ts sync <old public dir> | upload <old public dir> <dev|production>'
    )
}
