'use client'

import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import { Button, Select } from '@bishy/ui/kit'
import {
    FieldError,
    Label,
    RadioButton,
    RadioField,
    RadioGroup,
} from 'react-aria-components'
import { Controller, type useForm, useWatch } from 'react-hook-form'

import type { VposValues } from '@/features/vpos/vposFlow'

import { FormStatus, TextControl } from '@/features/forms/FormFields'
import { STEPS, useVposForm } from '@/features/vpos/useVposForm'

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

export function VposForm({ apiUrl }: { apiUrl: string }): ReactElement {
    const t = getTranslator()
    const form = useVposForm(apiUrl)
    const { control, last, step } = form
    const key = STEPS[step] ?? 'company'
    const using = useWatch({ control, name: 'isUsingVpos' }) === 'yes'

    return (
        <>
            <ol
                aria-label={t('vpos.form.progress')}
                className="mb-8 flex flex-wrap gap-x-6 gap-y-2">
                {STEPS.map((name, index) => (
                    <li
                        aria-current={index === step ? 'step' : undefined}
                        className={
                            index === step ? 'font-semibold' : 'text-tertiary'
                        }
                        key={name}>
                        {index + 1}. {t(`vpos.form.steps.${name}.title`)}
                    </li>
                ))}
            </ol>
            <form
                className="flex max-w-xl flex-col gap-4"
                noValidate
                onSubmit={event => void form.submit(event)}>
                <h3 className="text-xl font-semibold">
                    {t(`vpos.form.steps.${key}.title`)}
                </h3>
                <p className="text-tertiary">
                    {t(`vpos.form.steps.${key}.description`)}
                </p>
                {step === 0 && (
                    <Fields control={control} specs={COMPANY_FIELDS} />
                )}
                {step === 1 && (
                    <>
                        <IndustrySelect control={control} />
                        <Fields control={control} specs={SALES_FIELDS} />
                        <ProviderChoice control={control} />
                        {using && (
                            <TextControl
                                control={control}
                                label={t('vpos.form.fields.providerCompany')}
                                name="providerCompany"
                            />
                        )}
                    </>
                )}
                {last && <Fields control={control} specs={VPOS_FIELDS} />}
                <div className="flex gap-3">
                    <Button
                        color="secondary"
                        isDisabled={step === 0}
                        onPress={form.back}
                        size="md"
                        type="button">
                        {t('vpos.form.back')}
                    </Button>
                    {last ? (
                        <Button
                            isDisabled={form.submitting}
                            size="md"
                            type="submit">
                            {t('vpos.form.submit')}
                        </Button>
                    ) : (
                        <Button
                            onPress={() => void form.advance()}
                            size="md"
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
    specs,
}: {
    control: ReturnType<typeof useForm<VposValues>>['control']
    specs: readonly TextSpec[]
}): ReactElement {
    const t = getTranslator()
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
}: {
    control: ReturnType<typeof useForm<VposValues>>['control']
}): ReactElement {
    const t = getTranslator()
    return (
        <Controller
            control={control}
            name="companyIndustry"
            render={({ field, fieldState }) => (
                <Select
                    hint={fieldState.error?.message}
                    isInvalid={fieldState.invalid}
                    isRequired
                    items={INDUSTRIES.map(industry => {
                        const label = t(`vpos.form.industries.${industry}`)
                        return { id: label, label }
                    })}
                    label={t('vpos.form.fields.companyIndustry')}
                    name="companyIndustry"
                    onChange={value => {
                        field.onChange(String(value ?? ''))
                    }}
                    placeholder={t('vpos.form.select')}
                    value={field.value === '' ? null : field.value}>
                    {item => <Select.Item {...item} />}
                </Select>
            )}
        />
    )
}

function ProviderChoice({
    control,
}: {
    control: ReturnType<typeof useForm<VposValues>>['control']
}): ReactElement {
    const t = getTranslator()
    return (
        <Controller
            control={control}
            name="isUsingVpos"
            render={({ field, fieldState }) => (
                <RadioGroup
                    className="flex flex-col gap-2"
                    isInvalid={fieldState.invalid}
                    isRequired
                    name="isUsingVpos"
                    onChange={field.onChange}
                    orientation="horizontal"
                    value={field.value}>
                    <Label className="text-ui-secondary text-sm font-medium">
                        {t('vpos.form.fields.isUsingVpos')}
                    </Label>
                    <div className="flex gap-6">
                        {(['yes', 'no'] as const).map(choice => (
                            <RadioField key={choice} value={choice}>
                                <RadioButton className="group text-ui-primary flex cursor-pointer items-center gap-2">
                                    <span
                                        aria-hidden
                                        className="ring-ui-primary group-data-selected:bg-brand-solid group-data-selected:ring-brand-solid group-data-focus-visible:outline-brand flex size-4 items-center justify-center rounded-full ring-1 ring-inset group-data-focus-visible:outline-2 group-data-focus-visible:outline-offset-2">
                                        <span className="size-1.5 rounded-full bg-white opacity-0 group-data-selected:opacity-100" />
                                    </span>
                                    {t(`vpos.form.${choice}`)}
                                </RadioButton>
                            </RadioField>
                        ))}
                    </div>
                    <FieldError className="text-error-primary text-sm">
                        {fieldState.error?.message}
                    </FieldError>
                </RadioGroup>
            )}
        />
    )
}
