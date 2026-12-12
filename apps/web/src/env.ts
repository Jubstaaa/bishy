import { z } from 'zod'

const schema = z.object({
    API_URL: z.url(),
    CF_IMAGE_DELIVERY: z.stringbool().default(false),
    DEPLOY_ENV: z.enum(['dev', 'production']),
    SITE_URL: z.url().transform(value => value.replace(/\/$/, '')),
})

export type Env = z.infer<typeof schema>

export function getEnv(): Env {
    return parseEnv(process.env)
}

export function parseEnv(source: Record<string, string | undefined>): Env {
    return schema.parse(source)
}
