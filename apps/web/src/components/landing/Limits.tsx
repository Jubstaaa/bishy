import type { Limits as LimitsData } from '@bishy/api'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

const formatter = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 2 })

export function Limits({ data }: { data: LimitsData }): null | ReactElement {
    const t = getTranslator()
    if (data.limits.length === 0) {
        return null
    }
    return (
        <section aria-labelledby="limitler" className="py-8">
            <h2 className="mb-6 text-2xl font-semibold" id="limitler">
                {t('landing.limits')}
            </h2>
            <table className="w-full">
                <thead>
                    <tr>
                        <th className="py-2 text-start" scope="col">
                            {t('landing.limits')}
                        </th>
                        <th className="py-2 text-start" scope="col">
                            {t('landing.daily')}
                        </th>
                        <th className="py-2 text-start" scope="col">
                            {t('landing.monthly')}
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {data.limits.map(limit => (
                        <tr
                            className="border-separator border-t"
                            key={`${limit.title}-${limit.currency.code}`}>
                            <th
                                className="py-2 text-start font-medium"
                                scope="row">
                                {limit.title}
                            </th>
                            <td>
                                {formatAmount(
                                    limit.daily,
                                    limit.currency.symbol
                                )}
                            </td>
                            <td>
                                {formatAmount(
                                    limit.monthly,
                                    limit.currency.symbol
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {data.fees.length > 0 && (
                <>
                    <h3 className="mt-8 mb-4 text-xl font-semibold">
                        {t('landing.fees')}
                    </h3>
                    <ul className="space-y-2">
                        {data.fees.map(fee => (
                            <li key={`${fee.title}-${fee.currency.code}`}>
                                {fee.title}:{' '}
                                {formatAmount(fee.amount, fee.currency.symbol)}
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </section>
    )
}

function formatAmount(
    amount: null | number | undefined,
    symbol: string
): string {
    return amount === null || amount === undefined
        ? '-'
        : `${formatter.format(amount)} ${symbol}`
}
