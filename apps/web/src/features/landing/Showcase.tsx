import type { ReactElement, ReactNode } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import { DarkPanel } from '@/features/landing/DarkPanel'

const CARD =
    'group relative flex flex-col overflow-hidden rounded-[2rem] border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10'

export function Showcase(): ReactElement {
    return (
        <>
            <Security />
            <Highlights />
            <GetApp />
        </>
    )
}

function GetApp(): ReactElement {
    const t = getTranslator()
    return (
        <DarkPanel
            className="hidden lg:block"
            id="get-app"
            labelledBy="get-app-title">
            <div className="container mx-auto flex items-center justify-between gap-16 px-12 py-20">
                <div className="flex max-w-xl flex-col gap-5">
                    <h2
                        className="bg-gradient-to-b from-white to-white/50 bg-clip-text text-7xl leading-none font-semibold tracking-tighter text-transparent"
                        id="get-app-title">
                        {t('home.getApp.title')}
                    </h2>
                    <p className="text-xl text-white/70">
                        {t('home.getApp.description')}
                    </p>
                </div>
                <div className="relative rounded-[2rem] border border-white/15 bg-white/5 p-5 shadow-[0_0_80px_-20px] shadow-brand backdrop-blur">
                    <Image
                        alt={t('home.getApp.qrAlt')}
                        className="size-56 rounded-2xl bg-white p-3"
                        height={500}
                        sizes="224px"
                        src="/images/qr.png"
                        width={500}
                    />
                </div>
            </div>
        </DarkPanel>
    )
}

function Highlights(): ReactElement {
    const t = getTranslator()
    const fade = (chunks: ReactNode): ReactElement => (
        <span className="text-muted-foreground">{chunks}</span>
    )
    return (
        <div className="container mx-auto grid grid-cols-1 gap-5 px-4 md:px-8 lg:grid-cols-5">
            <article className={`${CARD} lg:col-span-3`}>
                <div className="flex flex-col gap-6 p-8 lg:p-12">
                    <h2 className="max-w-md text-4xl font-semibold tracking-tight lg:text-5xl">
                        {t.rich('home.highlights.cashback', {
                            span: fade,
                        })}
                    </h2>
                </div>
                <Image
                    alt={t('home.highlights.cashbackAlt')}
                    className="mt-auto ml-auto h-auto max-h-96 w-auto object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    height={500}
                    sizes="(min-width: 1024px) 30vw, 80vw"
                    src="/images/cashback_mockup.webp"
                    width={500}
                />
            </article>
            <article
                className={`${CARD} items-center justify-between gap-8 p-8 text-center lg:col-span-2 lg:p-12`}>
                <p className="text-xl font-semibold lg:text-2xl">
                    {t.rich('home.highlights.about', { span: fade })}
                </p>
                <Image
                    alt={t('home.highlights.aboutAlt')}
                    className="h-auto max-h-80 w-auto rotate-6 drop-shadow-2xl transition-transform duration-500 group-hover:rotate-3"
                    height={500}
                    sizes="(min-width: 1024px) 15vw, 50vw"
                    src="/images/hero.webp"
                    width={500}
                />
            </article>
            <article className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand to-primary p-8 text-white shadow-lg shadow-primary/20 lg:col-span-3 lg:p-12">
                <p className="text-4xl font-semibold tracking-tight text-balance lg:text-6xl">
                    {t.rich('home.highlights.smart', {
                        span: chunks => (
                            <span className="text-white/60">{chunks}</span>
                        ),
                        spanInverted: chunks => <span>{chunks}</span>,
                    })}
                </p>
            </article>
            <article
                className={`${CARD} justify-center p-8 lg:col-span-2 lg:p-12`}>
                <p className="text-2xl font-semibold lg:text-3xl">
                    {t.rich('home.highlights.support', {
                        span: chunks => (
                            <span className="mt-3 block text-base font-normal text-muted-foreground">
                                {chunks}
                            </span>
                        ),
                    })}
                </p>
            </article>
        </div>
    )
}

function Security(): ReactElement {
    const t = getTranslator()
    return (
        <section
            aria-labelledby="security-title"
            className="container mx-auto grid items-center gap-10 px-4 md:px-8 lg:grid-cols-2">
            <div className="flex flex-col items-center gap-5 text-center lg:items-start lg:text-left">
                <Image
                    alt=""
                    className="size-14"
                    height={200}
                    sizes="56px"
                    src="/images/secure_star.png"
                    width={200}
                />
                <h2
                    className="bg-gradient-to-br from-primary to-brand bg-clip-text text-5xl leading-[1.05] font-semibold tracking-tighter text-balance text-transparent lg:text-6xl"
                    id="security-title">
                    {t('home.security.title')}
                </h2>
                <p className="max-w-md text-lg text-muted-foreground">
                    {t('home.security.description')}
                </p>
            </div>
            <div className="relative flex items-center justify-center overflow-hidden rounded-[2rem] bg-[#030a17] p-10 lg:p-14">
                <div
                    aria-hidden="true"
                    className="absolute size-80 rounded-full bg-brand/40 blur-3xl"
                />
                <Image
                    alt=""
                    className="relative w-full max-w-xs drop-shadow-[0_30px_60px_rgba(0,140,255,0.45)]"
                    height={1000}
                    sizes="320px"
                    src="/images/lock.png"
                    width={1000}
                />
            </div>
        </section>
    )
}
