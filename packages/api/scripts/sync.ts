import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const source = process.argv[2]
if (source === undefined || !existsSync(source)) {
    throw new Error('Usage: bun run api:sync <path to openapi.json>')
}

copyFileSync(resolve(source), new URL('../openapi.json', import.meta.url))
execFileSync('bunx', ['openapi-ts'], {
    cwd: new URL('..', import.meta.url),
    stdio: 'inherit',
})
