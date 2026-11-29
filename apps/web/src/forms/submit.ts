import {
    commonContactCreateContact,
    commonVposApplyCreateVposApply,
} from '@bishy/api'

import type { ContactFormValues } from '@/forms/contactFields'

import { vposFormSchema } from '@/forms/vposFields'
import { toPayload, type VposValues } from '@/forms/vposFlow'

export type Outcome =
    'idle' | 'rate-limited' | 'rejected' | 'sent' | 'unavailable'

export type Result = Exclude<Outcome, 'idle'>

const HEADERS = { 'Accept-Language': 'tr' }

export function outcomeFor(status: number): Result {
    if (status >= 200 && status < 300) {
        return 'sent'
    }
    if (status === 429) {
        return 'rate-limited'
    }
    return status === 400 || status === 422 ? 'rejected' : 'unavailable'
}

export async function submitContact(
    apiUrl: string,
    values: ContactFormValues
): Promise<Result> {
    try {
        const { response } = await commonContactCreateContact({
            baseUrl: apiUrl,
            body: values,
            headers: HEADERS,
        })
        return response === undefined
            ? 'unavailable'
            : outcomeFor(response.status)
    } catch {
        return 'unavailable'
    }
}

export async function submitVpos(
    apiUrl: string,
    values: VposValues
): Promise<Result> {
    const body = vposFormSchema.safeParse(toPayload(values))
    if (!body.success) {
        return 'rejected'
    }
    try {
        const { response } = await commonVposApplyCreateVposApply({
            baseUrl: apiUrl,
            body: body.data,
            headers: HEADERS,
        })
        return response === undefined
            ? 'unavailable'
            : outcomeFor(response.status)
    } catch {
        return 'unavailable'
    }
}
