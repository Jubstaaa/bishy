import type { ReactElement, ReactNode } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import type { Stores } from '@/lib/stores'

import { StoreBadges } from '@/components/StoreBadges'
import { card } from '@/components/styles'

const span = (chunks: ReactNode): ReactElement => (
    <span className="text-muted font-normal">{chunks}</span>
)

export function Showcase({ stores }: { stores: Stores }): ReactElement {
    return (
        <div
            className="bg-background text-foreground my-12 flex flex-col gap-16 rounded-[2rem] px-4 py-16 lg:px-8"
            data-theme="dark">
            <Security />
            <Highlights />
            <GetApp stores={stores} />
        </div>
    )
}

function GetApp({ stores }: { stores: Stores }): ReactElement {
    const t = getTranslator()
    return (
        <section
            aria-labelledby="get-app-title"
            className="flex flex-col items-center gap-8 text-center"
            id="get-app">
            <h2
                className="text-4xl font-semibold lg:text-6xl"
                id="get-app-title">
                {t('home.getApp.title')}
            </h2>
            <p className="text-muted max-w-xl text-lg">
                {t('home.getApp.description')}
            </p>
            <Image
                alt={t('home.getApp.qrAlt')}
                className="hidden rounded-xl bg-white p-2 lg:block"
                height={250}
                src="/images/qr.png"
                width={250}
            />
            <StoreBadges stores={stores} />
        </section>
    )
}

function Highlights(): ReactElement {
    const t = getTranslator()
    return (
        <section
            aria-labelledby="highlights"
            className="grid gap-6 lg:grid-cols-2">
            <article
                className={`${card.base()} items-center gap-8 p-8 lg:col-span-2 lg:flex-row lg:p-16`}>
                <h2
                    className="text-4xl font-semibold lg:text-6xl"
                    id="highlights">
                    {t.rich('home.highlights.cashback', { span })}
                </h2>
                <Image
                    alt={t('home.highlights.cashbackAlt')}
                    className="h-auto max-h-96 w-auto"
                    height={2691}
                    sizes="(min-width: 1024px) 30vw, 70vw"
                    src="/images/cashback_mockup.webp"
                    width={2147}
                />
            </article>
            <article
                className={`${card.base()} items-center gap-8 p-8 text-center lg:p-12`}>
                <p className="text-xl font-semibold lg:text-2xl">
                    {t.rich('home.highlights.about', { span })}
                </p>
                <Image
                    alt={t('home.highlights.aboutAlt')}
                    className="h-auto max-h-80 w-auto rotate-12"
                    height={2525}
                    sizes="(min-width: 1024px) 20vw, 50vw"
                    src="/images/hero.webp"
                    width={1293}
                />
            </article>
            <div className="grid gap-6">
                <article
                    className={`${card.base()} bg-accent text-accent-foreground items-center justify-center p-8 text-center lg:p-12`}>
                    <p className="text-4xl font-semibold lg:text-5xl">
                        {t.rich('home.highlights.smart', {
                            span: chunks => (
                                <span className="font-normal">{chunks}</span>
                            ),
                        })}
                    </p>
                </article>
                <article
                    className={`${card.base()} items-center justify-center p-8 text-center lg:p-12`}>
                    <p className="text-2xl font-semibold lg:text-3xl">
                        {t.rich('home.highlights.support', { span })}
                    </p>
                </article>
            </div>
        </section>
    )
}

function Security(): ReactElement {
    const t = getTranslator()
    return (
        <section
            aria-labelledby="security"
            className="flex flex-col items-center gap-6 text-center">
            <Image
                alt=""
                className="h-auto w-48 lg:w-64"
                height={2048}
                src="/images/lock.png"
                width={1846}
            />
            <Image
                alt=""
                className="size-16 lg:size-24"
                height={901}
                src="/images/secure_star.png"
                width={900}
            />
            <h2
                className="text-brand text-4xl font-medium tracking-tight lg:text-7xl"
                id="security">
                {t('home.security.title')}
            </h2>
            <p className="text-muted text-lg font-medium">
                {t('home.security.description')}
            </p>
        </section>
    )
}
