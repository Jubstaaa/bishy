'use client'

import type { Locale } from '@bishy/i18n'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n/catalog'
import { Button } from '@bishy/ui/components/button'
import { FieldError, FieldLegend, FieldSet } from '@bishy/ui/components/field'
import { Label } from '@bishy/ui/components/label'
import { RadioGroup, RadioGroupItem } from '@bishy/ui/components/radio-group'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@bishy/ui/components/select'
import { useId } from 'react'
import { Controller, type useForm, useWatch } from 'react-hook-form'

import type { VposValues } from '@/features/vpos/vpos-flow'

import {
    CONTROL,
    FormStatus,
    RequiredField,
    TextControl,
} from '@/features/forms/form-fields'
import { STEPS, useVposForm } from '@/features/vpos/use-vpos-form'

type TextName = Exclude<
    keyof VposValues,
    'companyIndustry' | 'isUsingVpos' | 'providerCompany'
>

interface TextSpec {
    inputMode?: 'decimal' | 'numeric'
    name: TextName
    type?: 'email' | 'tel' | 'text' | 'url'
}

const INDUSTRIES = [
    'b2b',
    'b2c',
    'consulting',
    'retail',
    'education',
    'finance',
    'health',
    'hospitality',
    'legal',
    'marketing',
    'marketplace',
    'travel',
    'other',
] as const

const BUTTON = 'h-11 rounded-xl px-6'

const COMPANY_FIELDS: readonly TextSpec[] = [
    { name: 'companyName' },
    { inputMode: 'numeric', name: 'taxNumber' },
    { name: 'fullName' },
    { name: 'phone', type: 'tel' },
    { name: 'email', type: 'email' },
    { name: 'website', type: 'url' },
    { name: 'address' },
]

const SALES_FIELDS: readonly TextSpec[] = [
    { name: 'dailySalesVolume' },
    { name: 'monthlySalesVolume' },
    { name: 'averageSales' },
    { name: 'minMaxProductPrice' },
]

const VPOS_FIELDS: readonly TextSpec[] = [
    { inputMode: 'numeric', name: 'balanceTransferDay' },
    { inputMode: 'decimal', name: 'vposRate' },
]

export function VposForm({
    apiUrl,
    locale,
}: {
    apiUrl: string
    locale: Locale
}): ReactElement {
    const t = getTranslator(locale)
    const form = useVposForm(apiUrl, locale)
    const { control, last, step } = form
    const key = STEPS[step] ?? 'company'
    const using = useWatch({ control, name: 'isUsingVpos' }) === 'yes'

    return (
        <>
            <StepProgress locale={locale} step={step} />
            <form
                className="flex flex-col gap-5"
                noValidate
                onSubmit={event => void form.submit(event)}>
                <div className="flex flex-col gap-1">
                    <h3 className="text-xl font-semibold">
                        {t(`vpos.form.steps.${key}.title`)}
                    </h3>
                    <p className="text-muted-foreground">
                        {t(`vpos.form.steps.${key}.description`)}
                    </p>
                </div>
                {step === 0 && (
                    <Fields
                        control={control}
                        locale={locale}
                        specs={COMPANY_FIELDS}
                    />
                )}
                {step === 1 && (
                    <>
                        <IndustrySelect control={control} locale={locale} />
                        <Fields
                            control={control}
                            locale={locale}
                            specs={SALES_FIELDS}
                        />
                        <ProviderChoice control={control} locale={locale} />
                        {using && (
                            <TextControl
                                control={control}
                                label={t('vpos.form.fields.providerCompany')}
                                name="providerCompany"
                            />
                        )}
                    </>
                )}
                {last && (
                    <Fields
                        control={control}
                        locale={locale}
                        specs={VPOS_FIELDS}
                    />
                )}
                <div className="flex gap-3 pt-2">
                    <Button
                        className={BUTTON}
                        disabled={step === 0}
                        onClick={form.back}
                        size="lg"
                        type="button"
                        variant="outline">
                        {t('vpos.form.back')}
                    </Button>
                    {last ? (
                        <Button
                            className={BUTTON}
                            disabled={form.submitting}
                            size="lg"
                            type="submit">
                            {t('vpos.form.submit')}
                        </Button>
                    ) : (
                        <Button
                            className={BUTTON}
                            onClick={() => void form.advance()}
                            size="lg"
                            type="button">
                            {t('vpos.form.continue')}
                        </Button>
                    )}
                </div>
                <FormStatus
                    messages={{
                        'rate-limited': t('vpos.form.tooMany'),
                        'rejected': t('vpos.form.rejected'),
                        'sent': t('vpos.form.sent'),
                        'unavailable': t('vpos.form.unavailable'),
                    }}
                    outcome={form.outcome}
                />
            </form>
        </>
    )
}

function Fields({
    control,
    locale,
    specs,
}: {
    control: ReturnType<typeof useForm<VposValues>>['control']
    locale: Locale
    specs: readonly TextSpec[]
}): ReactElement {
    const t = getTranslator(locale)
    return (
        <>
            {specs.map(({ inputMode, name, type }) => (
                <TextControl
                    control={control}
                    inputMode={inputMode}
                    key={name}
                    label={t(`vpos.form.fields.${name}`)}
                    name={name}
                    type={type}
                />
            ))}
        </>
    )
}

function IndustrySelect({
    control,
    locale,
}: {
    control: ReturnType<typeof useForm<VposValues>>['control']
    locale: Locale
}): ReactElement {
    const t = getTranslator(locale)
    const id = useId()
    return (
        <Controller
            control={control}
            name="companyIndustry"
            render={({ field, fieldState }) => (
                <RequiredField
                    error={fieldState.error?.message}
                    id={id}
                    label={t('vpos.form.fields.companyIndustry')}>
                    <Select
                        name={field.name}
                        onValueChange={field.onChange}
                        value={field.value}>
                        <SelectTrigger
                            aria-invalid={fieldState.invalid}
                            aria-required
                            className={`${CONTROL} w-full data-[size=default]:h-11`}
                            id={id}
                            onBlur={field.onBlur}
                            ref={field.ref}>
                            <SelectValue placeholder={t('vpos.form.select')} />
                        </SelectTrigger>
                        <SelectContent>
                            {INDUSTRIES.map(industry => {
                                const label = t(
                                    `vpos.form.industries.${industry}`
                                )
                                return (
                                    <SelectItem key={industry} value={label}>
                                        {label}
                                    </SelectItem>
                                )
                            })}
                        </SelectContent>
                    </Select>
                </RequiredField>
            )}
        />
    )
}

function ProviderChoice({
    control,
    locale,
}: {
    control: ReturnType<typeof useForm<VposValues>>['control']
    locale: Locale
}): ReactElement {
    const t = getTranslator(locale)
    const id = useId()
    return (
        <Controller
            control={control}
            name="isUsingVpos"
            render={({ field, fieldState }) => (
                <FieldSet
                    className="gap-3"
                    data-invalid={fieldState.invalid ? true : undefined}>
                    <FieldLegend className="mb-0" variant="label">
                        {t('vpos.form.fields.isUsingVpos')}
                        <span aria-hidden className="text-primary">
                            *
                        </span>
                    </FieldLegend>
                    <RadioGroup
                        aria-invalid={fieldState.invalid}
                        aria-required
                        className="flex gap-6"
                        name={field.name}
                        onValueChange={field.onChange}
                        value={field.value}>
                        {(['yes', 'no'] as const).map(choice => (
                            <div
                                className="flex items-center gap-2"
                                key={choice}>
                                <RadioGroupItem
                                    id={`${id}-${choice}`}
                                    value={choice}
                                />
                                <Label htmlFor={`${id}-${choice}`}>
                                    {t(`vpos.form.${choice}`)}
                                </Label>
                            </div>
                        ))}
                    </RadioGroup>
                    <FieldError>{fieldState.error?.message}</FieldError>
                </FieldSet>
            )}
        />
    )
}

function StepProgress({
    locale,
    step,
}: {
    locale: Locale
    step: number
}): ReactElement {
    const t = getTranslator(locale)
    return (
        <ol
            aria-label={t('vpos.form.progress')}
            className="mb-8 flex flex-wrap gap-2">
            {STEPS.map((name, index) => (
                <li
                    aria-current={index === step ? 'step' : undefined}
                    className={`rounded-full border px-4 py-1.5 text-sm ${index === step ? 'border-primary bg-primary font-semibold text-primary-foreground' : index < step ? 'border-primary/30 bg-primary/10 text-primary' : 'text-muted-foreground'}`}
                    key={name}>
                    {index + 1}. {t(`vpos.form.steps.${name}.title`)}
                </li>
            ))}
        </ol>
    )
}
