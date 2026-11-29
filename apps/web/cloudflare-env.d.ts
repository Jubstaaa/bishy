interface FormRateLimiter {
    limit: (options: { key: string }) => Promise<{ success: boolean }>
}

interface CloudflareEnv {
    FORM_LIMITER?: FormRateLimiter
}
