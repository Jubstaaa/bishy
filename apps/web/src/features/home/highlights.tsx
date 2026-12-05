import type { ReactElement, ReactNode } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import { SpotlightCard } from '@/components/effects/spotlight-card'

const fade = (chunks: ReactNode): ReactElement => (
    <span className="text-muted-foreground">{chunks}</span>
)

export function Highlights(): ReactElement {
    const t = getTranslator()
    return (
        <div className="container mx-auto grid grid-cols-1 gap-5 px-4 md:px-8 lg:grid-cols-12">
            <SpotlightCard className="lg:col-span-7">
                <div className="relative flex flex-col gap-6 p-8 lg:p-12">
                    <h2 className="max-w-md text-4xl font-semibold tracking-tight lg:text-5xl">
                        {t.rich('home.highlights.cashback', { span: fade })}
                    </h2>
                </div>
                <Image
                    alt={t('home.highlights.cashbackAlt')}
                    className="relative mt-auto ml-auto h-auto max-h-96 w-auto object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                    height={500}
                    sizes="(min-width: 1024px) 30vw, 80vw"
                    src="/images/cashback_mockup.webp"
                    width={500}
                />
            </SpotlightCard>
            <SpotlightCard className="items-center justify-between gap-8 p-8 text-center lg:col-span-5 lg:p-12">
                <p className="relative text-xl font-semibold lg:text-2xl">
                    {t.rich('home.highlights.about', { span: fade })}
                </p>
                <Image
                    alt={t('home.highlights.aboutAlt')}
                    className="relative h-auto max-h-80 w-auto rotate-6 drop-shadow-[0_30px_60px_rgba(0,140,255,0.4)] transition-transform duration-700 group-hover:rotate-2"
                    height={500}
                    sizes="(min-width: 1024px) 15vw, 50vw"
                    src="/images/hero.webp"
                    width={500}
                />
            </SpotlightCard>
            <article className="relative isolate overflow-hidden rounded-[2rem] border border-glow/30 bg-[linear-gradient(135deg,var(--color-primary),oklch(0.35_0.15_262))] p-8 shadow-[0_40px_100px_-40px] shadow-brand lg:col-span-7 lg:p-12">
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.07)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(circle_at_80%_20%,black,transparent_70%)]"
                />
                <p className="text-4xl font-semibold tracking-tight text-balance text-white lg:text-6xl">
                    {t.rich('home.highlights.smart', {
                        span: chunks => (
                            <span className="text-white/65">{chunks}</span>
                        ),
                        spanInverted: chunks => <span>{chunks}</span>,
                    })}
                </p>
            </article>
            <SpotlightCard className="justify-center p-8 lg:col-span-5 lg:p-12">
                <p className="relative text-2xl font-semibold lg:text-3xl">
                    {t.rich('home.highlights.support', {
                        span: chunks => (
                            <span className="mt-3 block text-base font-normal text-muted-foreground">
                                {chunks}
                            </span>
                        ),
                    })}
                </p>
            </SpotlightCard>
        </div>
    )
}
