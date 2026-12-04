import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from '@bishy/ui/components/tabs'

import type { Limits } from '@/lib/api-types'

import { formatAmount } from '@/lib/format'

const CARD = 'rounded-2xl border bg-card p-6 shadow-sm'
const TRIGGER = 'h-full rounded-full px-5 text-sm data-[state=active]:shadow-sm'
const FREE = 'text-emerald-700'
const PAID = 'text-primary'

export function FeesAndLimits({ data }: { data: Limits }): ReactElement {
    const t = getTranslator()
    if (data.fees.length === 0 && data.limits.length === 0) {
        return (
            <p
                className="py-12 text-center text-muted-foreground"
                role="status">
                {t('fees.empty')}
            </p>
        )
    }
    return (
        <Tabs className="mx-auto w-full max-w-3xl gap-8" defaultValue="fees">
            <TabsList
                aria-label={t('fees.title')}
                className="mx-auto h-12 rounded-full p-1">
                <TabsTrigger className={TRIGGER} value="fees">
                    {t('fees.process')}
                </TabsTrigger>
                <TabsTrigger className={TRIGGER} value="limits">
                    {t('fees.limits')}
                </TabsTrigger>
            </TabsList>
            <TabsContent value="fees">
                <ul className="flex flex-col gap-3">
                    {data.fees.map(fee => (
                        <li
                            className={CARD}
                            key={`${fee.title}-${fee.currency.code}`}>
                            <h2 className="mb-2 text-lg font-semibold">
                                {fee.title}
                            </h2>
                            <div className="flex items-center justify-between gap-4">
                                <p className="text-sm text-muted-foreground">
                                    {fee.description}
                                </p>
                                <Amount
                                    symbol={fee.currency.symbol}
                                    value={fee.amount}
                                />
                            </div>
                        </li>
                    ))}
                </ul>
            </TabsContent>
            <TabsContent value="limits">
                <ul className="flex flex-col gap-3">
                    {data.limits.map(limit => (
                        <li
                            className={CARD}
                            key={`${limit.title}-${limit.currency.code}`}>
                            <h2 className="mb-4 text-lg font-semibold">
                                {limit.title}
                            </h2>
                            <dl className="flex flex-col gap-3">
                                <Row
                                    label={t('fees.monthly')}
                                    symbol={limit.currency.symbol}
                                    value={limit.monthly}
                                />
                                {limit.daily !== limit.monthly && (
                                    <Row
                                        label={t('fees.daily')}
                                        symbol={limit.currency.symbol}
                                        value={limit.daily}
                                    />
                                )}
                            </dl>
                        </li>
                    ))}
                </ul>
            </TabsContent>
        </Tabs>
    )
}

function Amount({
    symbol,
    value,
}: {
    symbol: string
    value: null | number | undefined
}): ReactElement {
    return (
        <p
            className={`shrink-0 text-right text-lg font-semibold ${value === 0 ? FREE : PAID}`}>
            {amountLabel(value, symbol)}
        </p>
    )
}

function amountLabel(
    amount: null | number | undefined,
    symbol: string
): string {
    const t = getTranslator()
    if (amount === 0) {
        return t('fees.free')
    }
    return amount === null || amount === undefined
        ? t('fees.unlimited')
        : formatAmount(amount, symbol)
}

function Row({
    label,
    symbol,
    value,
}: {
    label: string
    symbol: string
    value: null | number | undefined
}): ReactElement {
    return (
        <div className="flex items-center justify-between border-t pt-3">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd
                className={`font-semibold ${value === 0 || value === null ? FREE : PAID}`}>
                {amountLabel(value, symbol)}
            </dd>
        </div>
    )
}
