import type { Locale } from '@bishy/i18n'

import { getTranslator } from '@bishy/i18n/catalog'
import { useState } from 'react'
import { type FieldErrors, type Resolver, useForm } from 'react-hook-form'

import { trackVposApplyCompleted } from '@/features/consent/meta-pixel-events'
import { type Outcome, submitVpos } from '@/features/forms/submit'
import {
    EMPTY_VPOS,
    STEP_FIELDS,
    validateStep,
    type VposValues,
} from '@/features/vpos/vpos-flow'

export const STEPS = ['company', 'details', 'vpos'] as const

export function useVposForm(
    apiUrl: string,
    locale: Locale
): {
    advance: () => Promise<void>
    back: () => void
    control: ReturnType<typeof useForm<VposValues>>['control']
    last: boolean
    outcome: Outcome
    step: number
    submit: ReturnType<ReturnType<typeof useForm<VposValues>>['handleSubmit']>
    submitting: boolean
} {
    const t = getTranslator(locale)
    const [step, setStep] = useState(0)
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

    const { control, formState, getValues, handleSubmit, reset, trigger } =
        useForm<VposValues>({ defaultValues: EMPTY_VPOS, resolver })

    const submit = handleSubmit(async () => {
        setOutcome('idle')
        const result = await submitVpos(apiUrl, getValues())
        setOutcome(result)
        if (result === 'sent') {
            trackVposApplyCompleted()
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
        back: () => {
            setStep(Math.max(0, step - 1))
        },
        control,
        last: step === STEPS.length - 1,
        outcome,
        step,
        submit,
        submitting: formState.isSubmitting,
    }
}
