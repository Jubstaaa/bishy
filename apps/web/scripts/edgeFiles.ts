import { loadEnvConfig } from '@next/env'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'

import { parseEnv } from '../src/env'
import { edgeFiles } from '../src/hosting/edgeFiles'

const ROOT = join(import.meta.dirname, '..')
const OUT = join(ROOT, 'out')

loadEnvConfig(ROOT, false)

const env = parseEnv(process.env)
const files = edgeFiles({
    apiOrigin: new URL(env.API_URL).origin,
    deployEnv: env.DEPLOY_ENV,
})

writeFileSync(join(OUT, '_headers'), files.headers)
writeFileSync(join(OUT, '_redirects'), files.redirects)
