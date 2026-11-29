'use client'

import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import {
    Button,
    FieldError,
    Label,
    ListBox,
    Radio,
    RadioGroup,
    Select,
} from '@heroui/react'
import { Controller, type useForm, useWatch } from 'react-hook-form'

import type { VposValues } from '@/forms/vposFlow'

import {
    CaptchaSlot,
    FormStatus,
    HoneypotField,
    TextControl,
} from '@/components/form/shared'
import { STEPS, useVposForm } from '@/forms/useVposForm'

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

export function VposForm({ siteKey }: { siteKey: string }): ReactElement {
    const t = getTranslator()
    const form = useVposForm()
    const { control, last, step } = form
    const key = STEPS[step] ?? 'company'
    const using = useWatch({ control, name: 'isUsingVpos' }) === 'yes'

    return (
        <section aria-labelledby="form-title" className="py-12" id="form">
            <h2 className="mb-6 text-3xl font-bold" id="form-title">
                {t('vpos.form.title')}
            </h2>
            <ol
                aria-label={t('vpos.form.progress')}
                className="mb-8 flex flex-wrap gap-x-6 gap-y-2">
                {STEPS.map((name, index) => (
                    <li
                        aria-current={index === step ? 'step' : undefined}
                        className={
                            index === step ? 'font-semibold' : 'text-muted'
                        }
                        key={name}>
                        {index + 1}. {t(`vpos.form.steps.${name}.title`)}
                    </li>
                ))}
            </ol>
            <form
                className="flex max-w-xl flex-col gap-4"
                noValidate
                onFocusCapture={form.arm}
                onSubmit={event => void form.submit(event)}>
                <h3 className="text-xl font-semibold">
                    {t(`vpos.form.steps.${key}.title`)}
                </h3>
                <p className="text-muted">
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
                <HoneypotField />
                {last && (
                    <CaptchaSlot
                        armed={form.armed}
                        key={form.round}
                        onToken={form.setToken}
                        siteKey={siteKey}
                    />
                )}
                <div className="flex gap-3">
                    <Button
                        isDisabled={step === 0}
                        onPress={form.back}
                        type="button"
                        variant="secondary">
                        {t('vpos.form.back')}
                    </Button>
                    {last ? (
                        <Button
                            isDisabled={form.token === undefined}
                            type="submit">
                            {t('vpos.form.submit')}
                        </Button>
                    ) : (
                        <Button
                            onPress={() => void form.advance()}
                            type="button">
                            {t('vpos.form.continue')}
                        </Button>
                    )}
                </div>
                <FormStatus
                    messages={{
                        'rate-limited': t('vpos.form.tooMany'),
                        'sent': t('vpos.form.sent'),
                        'unavailable': t('vpos.form.unavailable'),
                        'verify-failed': t('vpos.form.verifyFailed'),
                    }}
                    outcome={form.outcome}
                />
            </form>
        </section>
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
                    isInvalid={fieldState.invalid}
                    isRequired
                    name="companyIndustry"
                    onChange={value => {
                        field.onChange(String(value ?? ''))
                    }}
                    placeholder={t('vpos.form.select')}
                    value={field.value === '' ? null : field.value}>
                    <Label>{t('vpos.form.fields.companyIndustry')}</Label>
                    <Select.Trigger>
                        <Select.Value />
                        <Select.Indicator />
                    </Select.Trigger>
                    <Select.Popover>
                        <ListBox>
                            {INDUSTRIES.map(industry => {
                                const label = t(
                                    `vpos.form.industries.${industry}`
                                )
                                return (
                                    <ListBox.Item
                                        id={label}
                                        key={industry}
                                        textValue={label}>
                                        {label}
                                        <ListBox.ItemIndicator />
                                    </ListBox.Item>
                                )
                            })}
                        </ListBox>
                    </Select.Popover>
                    <FieldError>{fieldState.error?.message}</FieldError>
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
                    isInvalid={fieldState.invalid}
                    isRequired
                    name="isUsingVpos"
                    onChange={field.onChange}
                    orientation="horizontal"
                    value={field.value}>
                    <Label>{t('vpos.form.fields.isUsingVpos')}</Label>
                    {(['yes', 'no'] as const).map(choice => (
                        <Radio key={choice} value={choice}>
                            <Radio.Control>
                                <Radio.Indicator />
                            </Radio.Control>
                            <Radio.Content>
                                <Label>{t(`vpos.form.${choice}`)}</Label>
                            </Radio.Content>
                        </Radio>
                    ))}
                    <FieldError>{fieldState.error?.message}</FieldError>
                </RadioGroup>
            )}
        />
    )
}
