export interface AppError {
    fieldErrors: Record<string, string>
    kind: AppErrorKind
    message: string
    outcomeUncertain: boolean
    retryable: boolean
    retryAfterSeconds: number | undefined
    status: number
    supportCode: string | undefined
}

export type AppErrorKind =
    | 'blocked'
    | 'conflict'
    | 'forbidden'
    | 'network'
    | 'notFound'
    | 'rateLimited'
    | 'server'
    | 'timeout'
    | 'unauthorized'
    | 'unknown'
    | 'validation'
