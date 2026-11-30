import { glob } from 'node:fs/promises'
import { basename } from 'node:path'
import { pathToFileURL } from 'node:url'

import type { EmailModule } from './liquid'

export interface Template {
    module: EmailModule
    name: string
}

const emailsDirectory = new URL('./emails/', import.meta.url)

export async function loadTemplates(): Promise<Template[]> {
    const files = await Array.fromAsync(glob('*.tsx', { cwd: emailsDirectory }))
    return Promise.all(
        files.sort().map(async file => ({
            module: (await import(
                pathToFileURL(new URL(file, emailsDirectory).pathname).href
            )) as EmailModule,
            name: basename(file, '.tsx'),
        }))
    )
}
