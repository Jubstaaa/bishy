import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import type { Cashback } from '@/lib/apiTypes'

import { card } from '@/components/variants'
import { formatDiscount } from '@/lib/format'

const CARD = card.base({ className: 'w-full gap-0 overflow-hidden p-0' })

export function Campaigns({
    cashbacks,
}: {
    cashbacks: readonly Cashback[]
}): ReactElement {
    const t = getTranslator()
    return (
        <section
            aria-labelledby="campaigns"
            className="container mx-auto px-4 py-16 lg:px-0">
            <h2 className="mb-12 text-center text-3xl font-bold" id="campaigns">
                {t('cashback.campaigns')}
            </h2>
            {cashbacks.length === 0 ? (
                <p className="text-muted py-12 text-center" role="status">
                    {t('cashback.empty')}
                </p>
            ) : (
                <ul className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    {cashbacks.map(cashback => (
                        <li className={CARD} key={cashback.id}>
                            {cashback.lightImageUrl.large && (
                                <Image
                                    alt=""
                                    className="h-auto w-full flex-none object-cover object-top"
                                    height={500}
                                    sizes="(min-width: 768px) 25vw, 90vw"
                                    src={cashback.lightImageUrl.large}
                                    width={500}
                                />
                            )}
                            <div className="relative px-4 py-5">
                                {cashback.lightImageUrl.thumbnail && (
                                    <Image
                                        alt={cashback.title}
                                        className="bg-background absolute top-0 left-1/2 z-10 size-14 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full p-3"
                                        height={100}
                                        sizes="56px"
                                        src={cashback.lightImageUrl.thumbnail}
                                        width={100}
                                    />
                                )}
                                <div className="text-foreground flex flex-col gap-3 pt-3.5 text-sm">
                                    <p>
                                        {t.rich('cashback.itemDescription', {
                                            discount: () => (
                                                <strong>
                                                    {formatDiscount(cashback)}
                                                </strong>
                                            ),
                                            title: () => (
                                                <strong>
                                                    {cashback.title}
                                                </strong>
                                            ),
                                        })}
                                    </p>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}
