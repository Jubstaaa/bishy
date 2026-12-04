import { loadEnvConfig } from '@next/env'
import { globSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

import { parseEnv } from '../src/env'
import { edgeFiles } from '../src/hosting/edge-files'
import { pagePolicy } from '../src/hosting/headers'
import { withPagePolicy } from '../src/hosting/with-page-policy'

const ROOT = join(import.meta.dirname, '..')
const OUT = join(ROOT, 'out')

loadEnvConfig(ROOT, false)

const env = parseEnv(process.env)
const apiOrigin = new URL(env.API_URL).origin

for (const file of globSync('**/*.html', { cwd: OUT })) {
    const path = join(OUT, file)
    const html = withPagePolicy(readFileSync(path, 'utf8'), scripts =>
        pagePolicy(apiOrigin, scripts)
    )
    writeFileSync(path, html)
}

const files = edgeFiles({ deployEnv: env.DEPLOY_ENV })
writeFileSync(join(OUT, '_headers'), files.headers)
writeFileSync(join(OUT, '_redirects'), files.redirects)
