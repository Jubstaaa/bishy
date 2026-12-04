import { formatMoney, PageHeader, TextFormField } from '@bishy/dashboard'
import { Card, CardContent } from '@bishy/ui/components/card'
import { useForm, useWatch } from 'react-hook-form'

import { t } from '@/copy'

import {
    calculateAnnualSavings,
    type SavingsInput,
} from './calculate-annual-savings'

const FIELDS = [
    'dailyMealCost',
    'employeeCount',
    'monthCount',
    'workingDays',
    'exemptionPercent',
] as const

export function TaxExemptionPage() {
    const { control } = useForm<SavingsInput>({ defaultValues: {} })
    const values = useWatch({ control })
    const savings = calculateAnnualSavings(values)
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageHeader
                description={t('merchant.taxExemption.description')}
                title={t('merchant.taxExemption.title')}
            />
            <Card>
                <CardContent>
                    <form
                        className="grid gap-4 sm:grid-cols-2"
                        noValidate
                        onSubmit={event => {
                            event.preventDefault()
                        }}>
                        {FIELDS.map(name => (
                            <TextFormField
                                control={control}
                                inputMode="decimal"
                                key={name}
                                label={t(
                                    `merchant.taxExemption.fields.${name}`
                                )}
                                name={name}
                                type="number"
                            />
                        ))}
                    </form>
                    <p
                        aria-live="polite"
                        className="mt-2 text-lg text-foreground">
                        {t('merchant.taxExemption.result')}:{' '}
                        <strong>
                            {savings === undefined ? '-' : formatMoney(savings)}
                        </strong>
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}
