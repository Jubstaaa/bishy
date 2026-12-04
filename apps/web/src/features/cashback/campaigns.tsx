import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import type { Cashback } from '@/lib/api-types'

import { SECTION_TITLE, SURFACE_CARD } from '@/components/layout/surfaces'
import { formatDiscount } from '@/lib/format'

export function Campaigns({
    cashbacks,
}: {
    cashbacks: readonly Cashback[]
}): ReactElement {
    const t = getTranslator()
    return (
        <section
            aria-labelledby="campaigns"
            className="container mx-auto px-4 md:px-8">
            <h2 className={`${SECTION_TITLE} mb-10 text-center`} id="campaigns">
                {t('cashback.campaigns')}
            </h2>
            {cashbacks.length === 0 ? (
                <p
                    className="py-12 text-center text-muted-foreground"
                    role="status">
                    {t('cashback.empty')}
                </p>
            ) : (
                <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {cashbacks.map(cashback => (
                        <li className={SURFACE_CARD} key={cashback.id}>
                            {cashback.lightImageUrl.large && (
                                <Image
                                    alt=""
                                    className="h-auto w-full flex-none object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                                    height={500}
                                    sizes="(min-width: 768px) 25vw, 90vw"
                                    src={cashback.lightImageUrl.large}
                                    width={500}
                                />
                            )}
                            <div className="relative bg-card px-5 pt-6 pb-6">
                                {cashback.lightImageUrl.thumbnail && (
                                    <Image
                                        alt={cashback.title}
                                        className="absolute top-0 left-1/2 z-10 size-14 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-card p-3 shadow-md ring-1 ring-border"
                                        height={100}
                                        sizes="56px"
                                        src={cashback.lightImageUrl.thumbnail}
                                        width={100}
                                    />
                                )}
                                <div className="flex flex-col gap-3 pt-3.5 text-center text-sm">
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
