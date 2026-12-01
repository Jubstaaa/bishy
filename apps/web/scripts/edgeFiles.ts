import { loadEnvConfig } from '@next/env'
import { globSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

import { parseEnv } from '../src/env'
import { edgeFiles } from '../src/hosting/edgeFiles'
import { exportedPage } from '../src/hosting/exportedPage'

const ROOT = join(import.meta.dirname, '..')
const OUT = join(ROOT, 'out')

loadEnvConfig(ROOT, false)

const env = parseEnv(process.env)
const pages = globSync('**/*.html', { cwd: OUT })
    .toSorted()
    .map(file => exportedPage(file, readFileSync(join(OUT, file), 'utf8')))
const files = edgeFiles({
    apiOrigin: new URL(env.API_URL).origin,
    deployEnv: env.DEPLOY_ENV,
    pages,
})

writeFileSync(join(OUT, '_headers'), files.headers)
writeFileSync(join(OUT, '_redirects'), files.redirects)
