import type { Cashback } from '@bishy/api'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import { card } from '@/components/styles'
import { formatDiscount } from '@/lib/format'

export function Campaigns({
    cashbacks,
}: {
    cashbacks: readonly Cashback[]
}): ReactElement {
    const t = getTranslator()
    return (
        <section aria-labelledby="campaigns" className="py-12">
            <h2 className="mb-10 text-center text-3xl font-bold" id="campaigns">
                {t('cashback.campaigns')}
            </h2>
            {cashbacks.length === 0 ? (
                <p className="text-muted py-12 text-center" role="status">
                    {t('cashback.empty')}
                </p>
            ) : (
                <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {cashbacks.map(cashback => (
                        <li
                            className={`${card.base()} overflow-hidden p-0`}
                            key={cashback.id}>
                            {cashback.lightImageUrl.large && (
                                <Image
                                    alt=""
                                    className="aspect-square w-full object-cover object-top"
                                    height={500}
                                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                                    src={cashback.lightImageUrl.large}
                                    width={500}
                                />
                            )}
                            <div className="relative px-4 pt-9 pb-5">
                                {cashback.lightImageUrl.thumbnail && (
                                    <Image
                                        alt={cashback.title}
                                        className="bg-background absolute start-1/2 top-0 size-14 -translate-x-1/2 -translate-y-1/2 rounded-full p-3 rtl:translate-x-1/2"
                                        height={100}
                                        src={cashback.lightImageUrl.thumbnail}
                                        width={100}
                                    />
                                )}
                                <p className="text-sm">
                                    {t.rich('cashback.itemDescription', {
                                        discount: () => (
                                            <strong>
                                                {formatDiscount(cashback)}
                                            </strong>
                                        ),
                                        title: () => (
                                            <strong>{cashback.title}</strong>
                                        ),
                                    })}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}
