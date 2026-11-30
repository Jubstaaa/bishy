import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'
import Link from 'next/link'

import { AnimatedCard } from '@/components/AnimatedCard'
import { JsonLd } from '@/components/JsonLd'
import { BadgeCard } from '@/components/pos/BadgeCard'
import { MaskIcon } from '@/components/pos/MaskIcon'
import { LARGE_ACTION, PosHero } from '@/components/pos/PosHero'
import { ReasonsCard } from '@/components/pos/ReasonsCard'
import { accent, accentOnNewLine } from '@/components/pos/rich'
import { StepsCarousel } from '@/components/pos/StepsCarousel'
import { SupportCard } from '@/components/pos/SupportCard'
import { getEnv } from '@/env'
import { breadcrumbJsonLd } from '@/lib/jsonld'
import { pageMetadata } from '@/lib/metadata'

const t = getTranslator()

const STEPS = [
    { icon: 'icon-[solar--link-circle-linear]', key: 'create' },
    { icon: 'icon-[gridicons--share-ios]', key: 'share' },
    { icon: 'icon-[ph--money-wavy]', key: 'collect' },
] as const
const REASONS = ['fast', 'safe', 'flexible', 'price'] as const
const FORM = '/vpos#form'

export const metadata: Metadata = pageMetadata({
    description: t('meta.payLinkDescription'),
    path: '/pay-with-link',
    title: t('nav.payLink'),
})

export default function PayWithLinkPage(): ReactElement {
    const env = getEnv()
    return (
        <div className="container mx-auto flex flex-col gap-8 px-4 lg:gap-20 lg:px-0">
            <PosHero
                button={t('payLink.hero.button')}
                description={t('payLink.hero.description')}
                href={FORM}
                imageAlt={t('payLink.hero.imageAlt')}
                imageSrc="/images/pay_with_link_hero.webp"
                title={t.rich('payLink.hero.title', { span: accentOnNewLine })}
            />
            <StepsCarousel
                breakpoints={{ 1024: { slidesPerView: 3, spaceBetween: 20 } }}
                slideClassName="w-2/3 lg:w-1/3"
                slidesPerView={1.5}
                spaceClassName="gap-[60px] lg:gap-5"
                steps={STEPS.map(({ icon, key }) => ({
                    description: t(`payLink.steps.items.${key}.description`),
                    icon,
                    title: t(`payLink.steps.items.${key}.title`),
                }))}
                stretch
            />
            <div className="flex h-auto flex-col gap-12 lg:h-[346px] lg:flex-row">
                <ReasonsCard
                    items={REASONS.map(key => ({
                        description: t(
                            `payLink.reasons.items.${key}.description`
                        ),
                        title: t(`payLink.reasons.items.${key}.title`),
                    }))}
                    title={t.rich('payLink.reasons.title', { span: accent })}
                />
                <BadgeCard
                    badge={<MaskIcon name="digital" size="size-[70px]" />}
                    className="aspect-auto h-full w-auto lg:aspect-square"
                    description={t('payLink.safePayment.description')}
                    title={t.rich('payLink.safePayment.title', {
                        span: accent,
                    })}
                    titleClassName="text-2xl lg:text-[30px]"
                />
            </div>
            <div className="flex h-auto flex-col gap-3 lg:h-[400px] lg:flex-row lg:gap-12">
                <BadgeCard
                    badge={
                        <span
                            aria-hidden
                            className="icon-[solar--link-circle-linear] size-12 text-white"
                        />
                    }
                    button={
                        <Link className={LARGE_ACTION} href={FORM}>
                            {t('payLink.cost.button')}
                        </Link>
                    }
                    className="aspect-auto h-full w-auto lg:aspect-square"
                    description={t('payLink.cost.description')}
                    descriptionClassName="text-lg leading-relaxed"
                    reverse={false}
                    title={t.rich('payLink.cost.title', {
                        span: accentOnNewLine,
                    })}
                    titleClassName="text-[30px] leading-tight"
                />
                <AnimatedCard cardClassName="w-full p-0" className="w-full">
                    <Image
                        alt={t('payLink.cost.imageAlt')}
                        className="aspect-square h-full w-full object-cover object-center lg:aspect-auto"
                        height={1920}
                        sizes="(min-width: 1024px) 50vw, 90vw"
                        src="/images/pay_with_link-2.webp"
                        width={1920}
                    />
                </AnimatedCard>
            </div>
            <SupportCard
                description={t('payLink.communication.description')}
                imageAlt={t('payLink.communication.imageAlt')}
                subTitle={t.rich('payLink.communication.subTitle', {
                    span: accent,
                })}
                title={t.rich('payLink.communication.title', { span: accent })}
            />
            <JsonLd
                data={breadcrumbJsonLd(env, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.payLink'), path: '/pay-with-link' },
                ])}
            />
        </div>
    )
}
