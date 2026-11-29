import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import { Banknote, Link2, Share2, Wallet } from 'lucide-react'
import Link from 'next/link'

import { InfoCards } from '@/components/InfoCards'
import { JsonLd } from '@/components/JsonLd'
import {
    accent,
    accentOnNewLine,
    Band,
    PosHero,
    SupportBand,
} from '@/components/pos/Bands'
import { primaryAction } from '@/components/styles'
import { getEnv } from '@/env'
import { breadcrumbJsonLd } from '@/lib/jsonld'
import { pageMetadata } from '@/lib/metadata'

const t = getTranslator()

const STEPS = [
    { icon: Link2, key: 'create' },
    { icon: Share2, key: 'share' },
    { icon: Banknote, key: 'collect' },
] as const
const REASONS = ['fast', 'safe', 'flexible', 'price'] as const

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
                image={{
                    alt: t('payLink.hero.imageAlt'),
                    height: 1560,
                    src: '/images/pay_with_link_hero.webp',
                    width: 1438,
                }}
                title={t.rich('payLink.hero.title', {
                    span: accentOnNewLine,
                })}
            />
            <InfoCards
                heading={t('payLink.steps.heading')}
                hideHeading
                id="steps"
                items={STEPS.map(({ icon, key }) => ({
                    description: t(`payLink.steps.items.${key}.description`),
                    icon,
                    title: t(`payLink.steps.items.${key}.title`),
                }))}
            />
            <Band
                heading={t.rich('payLink.reasons.title', { span: accent })}
                id="reasons"
                soft>
                <ul className="flex list-disc flex-col gap-4 ps-5">
                    {REASONS.map(key => (
                        <li key={key}>
                            <span className="font-bold">
                                {t(`payLink.reasons.items.${key}.title`)}
                            </span>{' '}
                            → {t(`payLink.reasons.items.${key}.description`)}
                        </li>
                    ))}
                </ul>
            </Band>
            <Band
                heading={t.rich('payLink.safePayment.title', { span: accent })}
                icon={<Wallet aria-hidden className="size-10" />}
                id="safe-payment">
                <p className="text-muted text-lg">
                    {t('payLink.safePayment.description')}
                </p>
            </Band>
            <Band
                heading={t.rich('payLink.cost.title', {
                    span: accentOnNewLine,
                })}
                icon={<Link2 aria-hidden className="size-10" />}
                id="cost"
                image={{
                    alt: t('payLink.cost.imageAlt'),
                    height: 800,
                    src: '/images/pay_with_link-2.webp',
                    width: 1468,
                }}>
                <p className="text-muted text-lg">
                    {t('payLink.cost.description')}
                </p>
                <Link
                    className={`${primaryAction} self-start`}
                    href="/vpos#form">
                    {t('payLink.cost.button')}
                </Link>
            </Band>
            <SupportBand
                description={t('payLink.communication.description')}
                id="support"
                image={{
                    alt: t('payLink.communication.imageAlt'),
                    height: 1529,
                    src: '/images/vpos-3.webp',
                    width: 894,
                }}
                subTitle={t.rich('payLink.communication.subTitle', {
                    span: accent,
                })}
                title={t.rich('payLink.communication.title', {
                    span: accent,
                })}
            />
            <JsonLd
                data={breadcrumbJsonLd(env, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.payLink'), path: '/pay-with-link' },
                ])}
            />
        </>
    )
}
