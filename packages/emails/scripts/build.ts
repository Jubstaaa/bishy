import { mkdir, rm, writeFile } from 'node:fs/promises'

import { compile, describe } from '../src/liquid'
import { loadTemplates } from '../src/templates'

const distribution = new URL('../dist/', import.meta.url)

await rm(distribution, { force: true, recursive: true })
await mkdir(distribution, { recursive: true })

const manifest: Record<string, unknown> = {}
for (const { module, name } of await loadTemplates()) {
    await writeFile(
        new URL(`${name}.html`, distribution),
        await compile(module)
    )
    manifest[name] = { file: `${name}.html`, ...describe(module.schema) }
}
await writeFile(
    new URL('manifest.json', distribution),
    `${JSON.stringify(manifest, null, 4)}\n`
)
