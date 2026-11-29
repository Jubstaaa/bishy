import type { z } from 'zod'

import {
    commonContactCreateContact,
    commonVposApplyCreateVposApply,
} from '@bishy/api'
import { getCloudflareContext } from '@opennextjs/cloudflare'

import { getEnv, getServerEnv } from '@/env'

import type { contactSchema, vposSchema } from './definitions'
import type { FormDeps } from './forms'

import { verifyTurnstile } from './turnstile'

async function allow(ip: string): Promise<boolean> {
    const binding = await limiter()
    if (!binding) {
        return process.env.NODE_ENV !== 'production'
    }
    return (await binding.limit({ key: ip })).success
}

function baseDeps(): Omit<FormDeps<never>, 'forward'> {
    const env = getEnv()
    return {
        limit: allow,
        siteOrigin: new URL(env.SITE_URL).origin,
        verifyTurnstile: (token, ip) =>
            verifyTurnstile(getServerEnv().TURNSTILE_SECRET_KEY, token, ip),
    }
}

async function limiter(): Promise<FormRateLimiter | undefined> {
    const { env } = await getCloudflareContext({ async: true })
    return env.FORM_LIMITER
}

const HEADERS = { 'Accept-Language': 'tr' }

export function contactDeps(): FormDeps<z.output<typeof contactSchema>> {
    const { API_URL } = getEnv()
    return {
        ...baseDeps(),
        forward: async body =>
            (
                await commonContactCreateContact({
                    baseUrl: API_URL,
                    body,
                    headers: HEADERS,
                })
            ).response ?? unreachable(),
    }
}

export function vposDeps(): FormDeps<z.output<typeof vposSchema>> {
    const { API_URL } = getEnv()
    return {
        ...baseDeps(),
        forward: async body =>
            (
                await commonVposApplyCreateVposApply({
                    baseUrl: API_URL,
                    body,
                    headers: HEADERS,
                })
            ).response ?? unreachable(),
    }
}

function unreachable(): Response {
    return new Response(null, { status: 502 })
}
