'use client'

import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import { Tabs } from '@heroui/react'

import type { Limits } from '@/lib/apiTypes'

import { card } from '@/components/variants'
import { formatAmount } from '@/lib/format'

const PANEL = 'w-full px-4'
const CARD = card.base({ className: 'p-4' })

export function FeesAndLimits({ data }: { data: Limits }): ReactElement {
    const t = getTranslator()
    if (data.fees.length === 0 && data.limits.length === 0) {
        return (
            <p className="text-muted py-12 text-center" role="status">
                {t('fees.empty')}
            </p>
        )
    }
    return (
        <Tabs className="w-full" variant="secondary">
            <Tabs.ListContainer>
                <Tabs.List
                    aria-label={t('fees.title')}
                    className="border-separator relative w-full gap-6 rounded-none border-b p-0">
                    <Tabs.Tab className="h-12 max-w-fit px-0" id="fees">
                        {t('fees.process')}
                        <Tabs.Indicator />
                    </Tabs.Tab>
                    <Tabs.Tab className="h-12 max-w-fit px-0" id="limits">
                        {t('fees.limits')}
                        <Tabs.Indicator />
                    </Tabs.Tab>
                </Tabs.List>
            </Tabs.ListContainer>
            <Tabs.Panel className={PANEL} id="fees">
                <ul className="mt-4 space-y-4">
                    {data.fees.map(fee => (
                        <li
                            className={CARD}
                            key={`${fee.title}-${fee.currency.code}`}>
                            <h2 className="text-accent mb-2 text-lg font-semibold">
                                {fee.title}
                            </h2>
                            <div className="flex items-center justify-between gap-2">
                                <p className="text-default-600 mb-2 text-sm">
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
            </Tabs.Panel>
            <Tabs.Panel className={PANEL} id="limits">
                <ul className="mt-4 space-y-4">
                    {data.limits.map(limit => (
                        <li
                            className={CARD}
                            key={`${limit.title}-${limit.currency.code}`}>
                            <h2 className="text-accent mb-4 text-lg font-semibold">
                                {limit.title}
                            </h2>
                            <dl className="space-y-4">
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
            </Tabs.Panel>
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
    const tone = value === 0 ? 'text-success' : 'text-accent'
    return (
        <p className={`shrink-0 text-right font-semibold ${tone}`}>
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
    const tone = value === 0 || value === null ? 'text-success' : 'text-accent'
    return (
        <div className="flex items-center justify-between">
            <dt className="text-default-600 text-sm">{label}</dt>
            <dd className={`font-semibold ${tone}`}>
                {amountLabel(value, symbol)}
            </dd>
        </div>
    )
}
