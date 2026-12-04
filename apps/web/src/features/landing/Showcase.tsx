import type { ReactElement, ReactNode } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import { AnimatedCard } from '@/components/motion/AnimatedCard'
import { FadeSpan } from '@/features/landing/FadeSpan'
import { ScrollFade } from '@/features/landing/ScrollFade'
import { SecurityStage } from '@/features/landing/SecurityStage'

const GLOW =
    'before:absolute before:inset-0 before:z-10 before:size-full before:overflow-hidden before:bg-brand-600/10 before:blur-3xl'

const LEFT_SQUARES: Record<string, string> = {
    '1-3': 'bg-[#ee1ac6] text-[#ee1ac6] shadow-dynamic',
    '2-1': 'bg-[#a0ffb4] text-[#a0ffb4] shadow-dynamic',
    '3-2': 'bg-[#189aac] text-[#189aac] shadow-dynamic',
}

const RIGHT_SQUARES: Record<string, string> = {
    '1-0': 'bg-[#ffc600] text-[#ffc600] shadow-dynamic',
    '5-5': 'bg-[#24ff7b] text-[#24ff7b] shadow-dynamic',
}

const COLUMNS = 7

export function Showcase(): ReactElement {
    return (
        <div className="bg-ui-primary relative mx-auto flex w-full flex-col gap-20 transition-colors duration-500">
            <Security />
            <Highlights />
            <GetApp />
        </div>
    )
}

function GetApp(): ReactElement {
    const t = getTranslator()
    return (
        <section
            aria-labelledby="get-app-title"
            className="relative mt-[50dvh] hidden w-full justify-between px-4 lg:flex lg:px-8"
            id="get-app">
            <div className="flex flex-col items-center justify-center gap-8 lg:absolute lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:gap-14">
                <div className="flex flex-col items-center justify-center gap-6 text-center">
                    <h2
                        className="bg-linear-to-t from-white to-white/40 bg-clip-text text-[50px] leading-none font-semibold tracking-tighter text-transparent lg:text-[80px]"
                        id="get-app-title">
                        {t('home.getApp.title')}
                    </h2>
                    <p className="text-ui-secondary mx-auto text-lg md:leading-6 lg:text-[22px]">
                        {t('home.getApp.description')}
                    </p>
                </div>
                <Image
                    alt={t('home.getApp.qrAlt')}
                    className="size-[250px]"
                    height={500}
                    sizes="250px"
                    src="/images/qr.png"
                    width={500}
                />
            </div>
            <Squares colors={LEFT_SQUARES} count={column => COLUMNS - column} />
            <Squares colors={RIGHT_SQUARES} count={column => column + 1} />
        </section>
    )
}

function Highlights(): ReactElement {
    const t = getTranslator()
    const fade = (chunks: ReactNode): ReactElement => (
        <span className="opacity-30">{chunks}</span>
    )
    return (
        <div className="container mx-auto flex flex-col gap-6 px-4 lg:px-8">
            <AnimatedCard
                cardClassName={`items-center justify-start gap-9 p-8 lg:p-16 ${GLOW}`}>
                <div className="flex h-full w-full flex-col items-center justify-start gap-2 lg:items-start">
                    <h2 className="text-ui-primary relative block text-center text-5xl font-semibold lg:text-6xl">
                        {t.rich('home.highlights.cashback', {
                            span: chunks => (
                                <>
                                    <br />
                                    {fade(chunks)}
                                    <br />
                                </>
                            ),
                        })}
                    </h2>
                </div>
                <Image
                    alt={t('home.highlights.cashbackAlt')}
                    className="relative top-0 right-0 h-auto lg:absolute"
                    height={500}
                    sizes="(min-width: 1024px) 500px, 90vw"
                    src="/images/cashback_mockup.webp"
                    width={500}
                />
            </AnimatedCard>
            <div className="grid grid-cols-1 grid-rows-none gap-6 lg:grid-cols-2 lg:grid-rows-2">
                <AnimatedCard
                    cardClassName={`items-center justify-start gap-8 p-8 lg:gap-16 lg:p-16 ${GLOW}`}
                    className="lg:row-span-2">
                    <div className="flex flex-col items-center justify-center gap-2">
                        <p className="text-ui-primary relative block text-center text-xl font-semibold lg:text-2xl">
                            {t.rich('home.highlights.about', { span: fade })}
                        </p>
                    </div>
                    <Image
                        alt={t('home.highlights.aboutAlt')}
                        className="h-auto w-1/2 rotate-12"
                        height={500}
                        sizes="(min-width: 1024px) 250px, 50vw"
                        src="/images/hero.webp"
                        width={500}
                    />
                </AnimatedCard>
                <AnimatedCard
                    cardClassName="bg-brand-solid items-center justify-center gap-8 p-8 lg:gap-16 lg:p-16"
                    className="lg:row-span-1">
                    <div className="flex flex-col items-center justify-center gap-2">
                        <ScrollFade className="text-ui-primary relative block text-center text-4xl font-semibold lg:text-6xl">
                            {t.rich('home.highlights.smart', {
                                span: chunks => <FadeSpan>{chunks}</FadeSpan>,
                                spanInverted: chunks => (
                                    <FadeSpan inverted>{chunks}</FadeSpan>
                                ),
                            })}
                        </ScrollFade>
                    </div>
                </AnimatedCard>
                <AnimatedCard
                    cardClassName={`items-center justify-center gap-16 p-8 lg:p-16 ${GLOW}`}
                    className="row-span-1">
                    <div className="flex flex-col items-center justify-center gap-2">
                        <p className="text-ui-primary relative block text-center text-2xl font-semibold lg:text-3xl">
                            {t.rich('home.highlights.support', { span: fade })}
                        </p>
                    </div>
                </AnimatedCard>
            </div>
        </div>
    )
}

function Security(): ReactElement {
    const t = getTranslator()
    return (
        <SecurityStage
            lock={
                <Image
                    alt=""
                    className="w-full"
                    height={1000}
                    sizes="(min-width: 768px) 768px, 90vw"
                    src="/images/lock.png"
                    width={1000}
                />
            }>
            <Image
                alt=""
                className="size-16 lg:size-24"
                height={200}
                sizes="96px"
                src="/images/secure_star.png"
                width={200}
            />
            <div className="flex flex-col items-center justify-center gap-2 lg:gap-4">
                <h2 className="from-brand-600 to-brand-600/40 bg-linear-to-t bg-clip-text text-[50px] leading-none font-medium tracking-tighter text-transparent lg:text-[100px]">
                    {t('home.security.title')}
                </h2>
                <p className="text-ui-secondary text-lg font-medium">
                    {t('home.security.description')}
                </p>
            </div>
        </SecurityStage>
    )
}

function Squares({
    colors,
    count,
}: {
    colors: Record<string, string>
    count: (column: number) => number
}): ReactElement {
    return (
        <div aria-hidden className="hidden gap-2 lg:flex">
            {Array.from({ length: COLUMNS }, (_, column) => (
                <div className="flex flex-col justify-end gap-2" key={column}>
                    {Array.from({ length: count(column) }, (__, row) => (
                        <div
                            className={`size-16 rounded-2xl ${
                                colors[`${String(column)}-${String(row)}`] ??
                                'bg-[#161616]'
                            }`}
                            key={row}
                        />
                    ))}
                </div>
            ))}
        </div>
    )
}
