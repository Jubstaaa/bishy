import { execFileSync } from 'node:child_process'
import { mkdtempSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { gzipSync } from 'node:zlib'

const FREE_LIMIT = 3 * 1024 * 1024
const PAID_LIMIT = 10 * 1024 * 1024

const outdir = mkdtempSync(join(tmpdir(), 'bishy-worker-'))
execFileSync('bunx', ['wrangler', 'deploy', '--dry-run', '--outdir', outdir], {
    stdio: 'ignore',
})

function files(directory: string): string[] {
    return readdirSync(directory).flatMap(name => {
        const path = join(directory, name)
        return statSync(path).isDirectory() ? files(path) : [path]
    })
}

let raw = 0
let compressed = 0
for (const file of files(outdir)) {
    if (/\.(?:js|mjs|wasm)$/.test(file)) {
        const bytes = readFileSync(file)
        raw += bytes.byteLength
        compressed += gzipSync(bytes).byteLength
    }
}

const mib = (bytes: number): string => (bytes / 1024 / 1024).toFixed(2)
console.log(`Worker bundle: ${mib(raw)} MiB raw, ${mib(compressed)} MiB gzip`)
console.log(
    `Limits: ${mib(FREE_LIMIT)} MiB (Free plan), ${mib(PAID_LIMIT)} MiB (Paid plan), compressed`
)
if (compressed > FREE_LIMIT) {
    console.warn(
        'WARNING: the Worker exceeds the 3 MiB Free plan limit; it needs the Paid plan.'
    )
}
if (compressed > PAID_LIMIT) {
    throw new Error('The Worker exceeds the 10 MiB Paid plan limit.')
}
