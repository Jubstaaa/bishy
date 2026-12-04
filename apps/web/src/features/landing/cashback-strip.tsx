import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import type { Cashback } from '@/lib/api-types'

const COPIES_OF_LIST = 5
const SLIDE_SECONDS = 1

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
    const duration = `${String(logos.length * COPIES_OF_LIST * SLIDE_SECONDS)}s`
    return (
        <section
            aria-labelledby="cashback-strip"
            className="flex flex-col gap-10">
            <h2
                className="mx-auto max-w-3xl px-4 text-center text-4xl font-semibold tracking-tight text-balance text-foreground lg:text-5xl"
                id="cashback-strip">
                {t.rich('home.cashbackStrip', {
                    span: chunks => (
                        <span className="text-primary">{chunks}</span>
                    ),
                })}
            </h2>
            <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
                <div
                    className="animate-marquee flex w-max motion-reduce:animate-none"
                    style={{ animationDuration: duration }}>
                    {[false, true].map(hidden => (
                        <ul
                            aria-hidden={hidden || undefined}
                            className="flex shrink-0 gap-6 pe-6"
                            key={String(hidden)}>
                            {Array.from({ length: COPIES_OF_LIST }, (_, copy) =>
                                logos.map(logo => (
                                    <li
                                        className="flex size-32 flex-none shrink-0 items-center justify-center rounded-3xl border bg-card p-4 shadow-sm transition-transform hover:-translate-y-1"
                                        key={`${String(copy)}-${logo.id}`}>
                                        <Image
                                            alt={
                                                hidden || copy > 0
                                                    ? ''
                                                    : logo.title
                                            }
                                            className="h-auto w-full"
                                            height={300}
                                            sizes="128px"
                                            src={logo.src}
                                            width={300}
                                        />
                                    </li>
                                ))
                            )}
                        </ul>
                    ))}
                </div>
            </div>
        </section>
    )
}
