import { getTranslator } from '@bishy/i18n'
import { useState } from 'react'
import { type FieldErrors, type Resolver, useForm } from 'react-hook-form'

import { type Outcome, postForm } from '@/components/form/shared'
import {
    EMPTY_VPOS,
    STEP_FIELDS,
    toPayload,
    validateStep,
    type VposValues,
} from '@/forms/vposFlow'

export const STEPS = ['company', 'details', 'vpos'] as const

export function useVposForm(): {
    advance: () => Promise<void>
    arm: () => void
    armed: boolean
    back: () => void
    control: ReturnType<typeof useForm<VposValues>>['control']
    last: boolean
    outcome: Outcome
    round: number
    setToken: (token: string) => void
    step: number
    submit: ReturnType<ReturnType<typeof useForm<VposValues>>['handleSubmit']>
    token: string | undefined
} {
    const t = getTranslator()
    const [step, setStep] = useState(0)
    const [token, setToken] = useState<string>()
    const [round, setRound] = useState(0)
    const [armed, setArmed] = useState(false)
    const [outcome, setOutcome] = useState<Outcome>('idle')

    const resolver: Resolver<VposValues> = values => {
        const errors = validateStep(step, values, {
            invalid: t('vpos.form.invalid'),
            required: t('vpos.form.required'),
        })
        const found: FieldErrors<VposValues> = {}
        for (const [name, message] of Object.entries(errors)) {
            found[name as keyof VposValues] = { message, type: 'validation' }
        }
        return Object.keys(found).length === 0
            ? { errors: {}, values }
            : { errors: found, values: {} }
    }

    const { control, getValues, handleSubmit, reset, trigger } =
        useForm<VposValues>({ defaultValues: EMPTY_VPOS, resolver })

    const submit = handleSubmit(async () => {
        const result = await postForm('/api/vpos', {
            ...toPayload(getValues()),
            turnstileToken: token,
        })
        setOutcome(result)
        setToken(undefined)
        setRound(round + 1)
        if (result === 'sent') {
            reset(EMPTY_VPOS)
            setStep(0)
        }
    })

    return {
        advance: async () => {
            if (await trigger([...(STEP_FIELDS[step] ?? [])])) {
                setStep(step + 1)
            }
        },
        arm: () => {
            setArmed(true)
        },
        armed,
        back: () => {
            setStep(Math.max(0, step - 1))
        },
        control,
        last: step === STEPS.length - 1,
        outcome,
        round,
        setToken,
        step,
        submit,
        token,
    }
}
