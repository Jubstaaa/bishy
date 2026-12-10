import { z } from 'zod'

const schema = z.object({
    API_URL: z.url(),
    // Only a host on a Cloudflare zone with image transformations serves /cdn-cgi/image.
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
