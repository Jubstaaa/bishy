import type { Cashback } from '@bishy/api'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

export function CashbackStrip({
    cashbacks,
}: {
    cashbacks: readonly Cashback[]
}): null | ReactElement {
    const t = getTranslator()
    const logos = cashbacks.flatMap(cashback =>
        cashback.lightImageUrl.thumbnail
            ? [
                  {
                      id: cashback.id,
                      src: cashback.lightImageUrl.thumbnail,
                      title: cashback.title,
                  },
              ]
            : []
    )
    if (logos.length === 0) {
        return null
    }
    return (
        <section aria-labelledby="cashback-strip" className="py-12">
            <h2
                className="text-center text-3xl font-medium lg:text-5xl"
                id="cashback-strip">
                {t.rich('home.cashbackStrip', {
                    span: chunks => (
                        <span className="text-accent">{chunks}</span>
                    ),
                })}
            </h2>
            <div className="mt-10 overflow-hidden">
                <div className="animate-marquee flex w-max motion-reduce:animate-none">
                    {[false, true].map(hidden => (
                        <ul
                            aria-hidden={hidden || undefined}
                            className="flex min-w-[100vw] shrink-0 items-center justify-around gap-12 pe-12"
                            key={String(hidden)}>
                            {logos.map(logo => (
                                <li className="shrink-0" key={logo.id}>
                                    <Image
                                        alt={hidden ? '' : logo.title}
                                        className="size-28 object-contain"
                                        height={112}
                                        src={logo.src}
                                        width={112}
                                    />
                                </li>
                            ))}
                        </ul>
                    ))}
                </div>
            </div>
        </section>
    )
}
