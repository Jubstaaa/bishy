import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import { AnimatedCard } from '@/components/motion/AnimatedCard'
import { JsonLd } from '@/components/seo/JsonLd'
import { getEnv } from '@/env'
import { BadgeCard } from '@/features/vpos/BadgeCard'
import { LazyVposForm } from '@/features/vpos/LazyVposForm'
import { MaskIcon } from '@/features/vpos/MaskIcon'
import { PosHero } from '@/features/vpos/PosHero'
import { accent, accentOnNewLine } from '@/features/vpos/richText'
import { SoftCard } from '@/features/vpos/SoftCard'
import { StepsCarousel } from '@/features/vpos/StepsCarousel'
import { SupportCard } from '@/features/vpos/SupportCard'
import { breadcrumbJsonLd } from '@/lib/jsonld'
import { pageMetadata } from '@/lib/metadata'

const t = getTranslator()

const STEPS = [
    { icon: 'icon-[mynaui--credit-card]', key: 'options' },
    { icon: 'icon-[ph--money-wavy]', key: 'nextDay' },
    { icon: 'icon-[iconoir--card-lock]', key: 'secure' },
    { icon: 'icon-[f7--arrow-down-doc]', key: 'rates' },
] as const
const FIT = 'aspect-auto h-full w-auto lg:aspect-square'

export const metadata: Metadata = pageMetadata({
    description: t('meta.vposDescription'),
    path: '/vpos',
    title: t('nav.vpos'),
})

export default function VposPage(): ReactElement {
    const env = getEnv()
    return (
        <div className="container mx-auto flex flex-col gap-8 px-4 lg:gap-20 lg:px-0">
            <PosHero
                button={t('vpos.hero.button')}
                description={t('vpos.hero.description')}
                href="#form"
                imageAlt={t('vpos.hero.imageAlt')}
                imageSrc="/images/vpos_hero.webp"
                title={t.rich('vpos.hero.title', { span: accentOnNewLine })}
            />
            <StepsCarousel
                steps={STEPS.map(({ icon, key }) => ({
                    description: t(`vpos.steps.items.${key}.description`),
                    icon,
                    title: t(`vpos.steps.items.${key}.title`),
                }))}
            />
            <div className="flex h-auto flex-col gap-12 lg:h-[400px] lg:flex-row">
                <SoftCard
                    cardClassName="pb-[300px] lg:pb-12"
                    className="h-auto"
                    image={{
                        alt: t('vpos.advantages.imageAlt'),
                        className: 'lg:right-0',
                        src: '/images/vpos-1.webp',
                    }}>
                    <div className="flex h-full w-full flex-col justify-between gap-3 lg:w-1/2">
                        <h2 className="text-2xl leading-tight font-semibold tracking-tight lg:text-[30px]">
                            {t('vpos.advantages.title')}
                        </h2>
                        <p className="relative block text-start text-base leading-relaxed font-medium text-[#494949] dark:text-default-500">
                            {t('vpos.advantages.description')}
                        </p>
                    </div>
                </SoftCard>
                <BadgeCard
                    badge={
                        <span
                            aria-hidden
                            className="icon-[ph--shield-check-fill] size-12 text-white"
                        />
                    }
                    className={FIT}
                    description={t('vpos.safePayment.description')}
                    title={t('vpos.safePayment.title')}
                    titleClassName="text-2xl lg:text-[30px]"
                />
            </div>
            <SupportCard
                description={t('vpos.communication.description')}
                imageAlt={t('vpos.communication.imageAlt')}
                subTitle={t.rich('vpos.communication.subTitle', {
                    span: accent,
                })}
                title={t('vpos.communication.title')}
            />
            <LazyVposForm apiUrl={env.API_URL} title={t('vpos.form.title')} />
            <div className="flex h-auto flex-col gap-3 lg:h-[400px] lg:flex-row lg:gap-12">
                <BadgeCard
                    badge={
                        <MaskIcon name="bar-chart-square-down" size="size-12" />
                    }
                    className={FIT}
                    description={t('vpos.cost.description')}
                    title={t.rich('vpos.cost.title', {
                        span: accentOnNewLine,
                    })}
                    titleClassName="text-[30px] leading-tight"
                />
                <AnimatedCard cardClassName="w-full p-0" className="w-full">
                    <Image
                        alt={t('vpos.cost.imageAlt')}
                        className="aspect-square h-full w-full object-cover object-right lg:aspect-auto"
                        height={1920}
                        sizes="(min-width: 1024px) 50vw, 90vw"
                        src="/images/vpos-2.jpg"
                        width={1920}
                    />
                </AnimatedCard>
            </div>
            <JsonLd
                data={breadcrumbJsonLd(env, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.vpos'), path: '/vpos' },
                ])}
            />
        </div>
    )
}
