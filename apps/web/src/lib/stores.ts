import type { Env } from '@/env'

export interface Stores {
    appStore: string | undefined
    huawei: string | undefined
    playStore: string | undefined
}

export function storesFromEnv(env: Env): Stores {
    return {
        appStore: env.NEXT_PUBLIC_APP_STORE_URL,
        huawei: env.NEXT_PUBLIC_HUAWEI_URL,
        playStore: env.NEXT_PUBLIC_PLAY_STORE_URL,
    }
}
