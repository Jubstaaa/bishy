import { z } from 'zod'

const optional = <Schema extends z.ZodType>(schema: Schema) =>
    z.preprocess(value => (value === '' ? undefined : value), schema.optional())

const schema = z.object({
    API_URL: z.url(),
    ASSET_BASE_URL: z.url().transform(value => value.replace(/\/$/, '')),
    DEPLOY_ENV: z.enum(['dev', 'production']),
    NEXT_PUBLIC_APP_STORE_URL: optional(z.url()),
    NEXT_PUBLIC_CF_ANALYTICS_TOKEN: optional(z.string().min(1)),
    NEXT_PUBLIC_HUAWEI_URL: optional(z.url()),
    NEXT_PUBLIC_PLAY_STORE_URL: optional(z.url()),
    NEXT_PUBLIC_SAME_AS: optional(
        z
            .string()
            .transform(value => value.split(',').map(item => item.trim()))
            .pipe(z.array(z.url()))
    ),
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: z.string().min(1),
    SITE_URL: z.url().transform(value => value.replace(/\/$/, '')),
})

const serverSchema = z.object({ TURNSTILE_SECRET_KEY: z.string().min(1) })

export type Env = z.infer<typeof schema>

export function getEnv(): Env {
    return parseEnv(process.env)
}

export function getServerEnv(): { TURNSTILE_SECRET_KEY: string } {
    return parseServerEnv(process.env)
}

export function parseEnv(source: Record<string, string | undefined>): Env {
    return schema.parse(source)
}

export function parseServerEnv(source: Record<string, string | undefined>): {
    TURNSTILE_SECRET_KEY: string
} {
    return serverSchema.parse(source)
}
