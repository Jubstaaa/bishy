import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import type { Cashback } from '@/lib/api-types'

import { SECTION_TITLE } from '@/components/layout/surfaces'

const COPIES_OF_LIST = 5
const SLIDE_SECONDS = 1.4

export function BrandMarquee({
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
    if (logos.length === 0) return null
    const duration = `${String(logos.length * COPIES_OF_LIST * SLIDE_SECONDS)}s`
    return (
        <section
            aria-labelledby="cashback-strip"
            className="flex flex-col gap-12">
            <h2
                className={`${SECTION_TITLE} mx-auto max-w-3xl px-6 text-center`}
                id="cashback-strip">
                {t.rich('home.cashbackStrip', {
                    span: chunks => <span className="text-glow">{chunks}</span>,
                })}
            </h2>
            <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
                <div
                    className="flex w-max animate-marquee motion-reduce:animate-none"
                    style={{ animationDuration: duration }}>
                    {[false, true].map(hidden => (
                        <ul
                            aria-hidden={hidden || undefined}
                            className="flex shrink-0 gap-5 pe-5"
                            key={String(hidden)}>
                            {Array.from({ length: COPIES_OF_LIST }, (_, copy) =>
                                logos.map(logo => (
                                    <li
                                        className="flex size-28 flex-none items-center justify-center rounded-3xl border border-white/10 bg-white p-4 shadow-[0_0_40px_-12px] shadow-brand/60 transition-transform duration-300 hover:-translate-y-1 hover:scale-105"
                                        key={`${String(copy)}-${logo.id}`}>
                                        <Image
                                            alt={
                                                hidden || copy > 0
                                                    ? ''
                                                    : logo.title
                                            }
                                            className="h-auto w-full"
                                            height={300}
                                            sizes="112px"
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
