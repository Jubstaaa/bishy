import type { Limits } from '@bishy/api'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import { card } from '@/components/styles'
import { formatAmount } from '@/lib/format'

export function amountLabel(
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
        <>
            {data.fees.length > 0 && (
                <section aria-labelledby="fees" className="py-8">
                    <h2 className="mb-6 text-2xl font-semibold" id="fees">
                        {t('fees.process')}
                    </h2>
                    <ul className="space-y-4">
                        {data.fees.map(fee => (
                            <li
                                className={`${card.base()} gap-2 p-5`}
                                key={`${fee.title}-${fee.currency.code}`}>
                                <h3 className="text-lg font-semibold">
                                    {fee.title}
                                </h3>
                                <div className="flex items-center justify-between gap-4">
                                    <p className="text-muted text-sm">
                                        {fee.description}
                                    </p>
                                    <p className="shrink-0 font-semibold">
                                        {amountLabel(
                                            fee.amount,
                                            fee.currency.symbol
                                        )}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
            {data.limits.length > 0 && (
                <section aria-labelledby="limits" className="py-8">
                    <h2 className="mb-6 text-2xl font-semibold" id="limits">
                        {t('fees.limits')}
                    </h2>
                    <ul className="space-y-4">
                        {data.limits.map(limit => (
                            <li
                                className={`${card.base()} gap-4 p-5`}
                                key={`${limit.title}-${limit.currency.code}`}>
                                <h3 className="text-lg font-semibold">
                                    {limit.title}
                                </h3>
                                <dl className="space-y-3">
                                    <Row
                                        label={t('fees.monthly')}
                                        value={amountLabel(
                                            limit.monthly,
                                            limit.currency.symbol
                                        )}
                                    />
                                    {limit.daily !== limit.monthly && (
                                        <Row
                                            label={t('fees.daily')}
                                            value={amountLabel(
                                                limit.daily,
                                                limit.currency.symbol
                                            )}
                                        />
                                    )}
                                </dl>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </>
    )
}

function Row({ label, value }: { label: string; value: string }): ReactElement {
    return (
        <div className="flex items-center justify-between gap-4">
            <dt className="text-muted text-sm">{label}</dt>
            <dd className="font-semibold">{value}</dd>
        </div>
    )
}
