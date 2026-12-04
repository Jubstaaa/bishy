import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import { Button } from '@bishy/ui/components/button'
import Link from 'next/link'

import { JsonLd } from '@/components/seo/json-ld'
import { getEnv } from '@/env'
import { BadgeCard } from '@/features/vpos/badge-card'
import { MaskIcon } from '@/features/vpos/mask-icon'
import { PosHero } from '@/features/vpos/pos-hero'
import { ReasonsCard } from '@/features/vpos/reasons-card'
import {
    accent,
    accentOnNewLine,
    glowOnNewLine,
} from '@/features/vpos/rich-text'
import { PhotoCard } from '@/features/vpos/soft-card'
import { StepCards } from '@/features/vpos/step-cards'
import { SupportCard } from '@/features/vpos/support-card'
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
        <>
            <PosHero
                button={t('payLink.hero.button')}
                description={t('payLink.hero.description')}
                href={FORM}
                image={{
                    alt: t('payLink.hero.imageAlt'),
                    height: 1193,
                    src: '/images/pay_with_link_hero.webp',
                    width: 1100,
                }}
                title={t.rich('payLink.hero.title', { span: glowOnNewLine })}
            />
            <div className="container mx-auto flex flex-col gap-5 px-4 md:px-8">
                <StepCards
                    columns={3}
                    steps={STEPS.map(({ icon, key }) => ({
                        description: t(
                            `payLink.steps.items.${key}.description`
                        ),
                        icon,
                        title: t(`payLink.steps.items.${key}.title`),
                    }))}
                />
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
                    <ReasonsCard
                        className="lg:col-span-3"
                        items={REASONS.map(key => ({
                            description: t(
                                `payLink.reasons.items.${key}.description`
                            ),
                            title: t(`payLink.reasons.items.${key}.title`),
                        }))}
                        title={t.rich('payLink.reasons.title', {
                            span: accent,
                        })}
                    />
                    <BadgeCard
                        badge={<MaskIcon name="digital" size="size-9" />}
                        className="lg:col-span-2"
                        description={t('payLink.safePayment.description')}
                        title={t.rich('payLink.safePayment.title', {
                            span: accent,
                        })}
                    />
                    <BadgeCard
                        badge={
                            <span
                                aria-hidden
                                className="icon-[solar--link-circle-linear] size-8"
                            />
                        }
                        button={
                            <Button
                                asChild
                                className="mt-2 h-12 rounded-xl px-6 text-base"
                                size="lg">
                                <Link href={FORM}>
                                    {t('payLink.cost.button')}
                                </Link>
                            </Button>
                        }
                        className="lg:col-span-2"
                        description={t('payLink.cost.description')}
                        title={t.rich('payLink.cost.title', {
                            span: accentOnNewLine,
                        })}
                    />
                    <PhotoCard
                        className="lg:col-span-3"
                        image={{
                            alt: t('payLink.cost.imageAlt'),
                            position: 'object-center',
                            src: '/images/pay_with_link-2.webp',
                        }}
                    />
                    <SupportCard
                        description={t('payLink.communication.description')}
                        imageAlt={t('payLink.communication.imageAlt')}
                        subTitle={t.rich('payLink.communication.subTitle', {
                            span: accent,
                        })}
                        title={t.rich('payLink.communication.title', {
                            span: accent,
                        })}
                    />
                </div>
            </div>
            <JsonLd
                data={breadcrumbJsonLd(env, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.payLink'), path: '/pay-with-link' },
                ])}
            />
        </>
    )
}
