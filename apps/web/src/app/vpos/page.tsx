import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import { Banknote, CreditCard, Percent, ShieldCheck } from 'lucide-react'

import { InfoCards } from '@/components/InfoCards'
import { JsonLd } from '@/components/JsonLd'
import { LazyVposForm } from '@/components/LazyVposForm'
import {
    accent,
    accentOnNewLine,
    Band,
    PosHero,
    SupportBand,
} from '@/components/pos/Bands'
import { getEnv } from '@/env'
import { breadcrumbJsonLd } from '@/lib/jsonld'
import { pageMetadata } from '@/lib/metadata'

const t = getTranslator()

const STEPS = [
    { icon: CreditCard, key: 'options' },
    { icon: Banknote, key: 'nextDay' },
    { icon: ShieldCheck, key: 'secure' },
    { icon: Percent, key: 'rates' },
] as const

export const metadata: Metadata = pageMetadata({
    description: t('meta.vposDescription'),
    path: '/vpos',
    title: t('nav.vpos'),
})

export default function VposPage(): ReactElement {
    const env = getEnv()
    return (
        <>
            <PosHero
                button={t('vpos.hero.button')}
                description={t('vpos.hero.description')}
                image={{
                    alt: t('vpos.hero.imageAlt'),
                    height: 841,
                    src: '/images/vpos_hero.webp',
                    width: 795,
                }}
                title={t.rich('vpos.hero.title', { span: accentOnNewLine })}
            />
            <InfoCards
                heading={t('vpos.steps.heading')}
                hideHeading
                id="steps"
                items={STEPS.map(({ icon, key }) => ({
                    description: t(`vpos.steps.items.${key}.description`),
                    icon,
                    title: t(`vpos.steps.items.${key}.title`),
                }))}
            />
            <Band
                heading={t('vpos.advantages.title')}
                id="advantages"
                image={{
                    alt: t('vpos.advantages.imageAlt'),
                    height: 2525,
                    src: '/images/vpos-1.webp',
                    width: 1293,
                }}
                soft>
                <p className="leading-relaxed font-medium">
                    {t('vpos.advantages.description')}
                </p>
            </Band>
            <Band
                heading={t('vpos.safePayment.title')}
                icon={<ShieldCheck aria-hidden className="size-10" />}
                id="safe-payment">
                <p className="text-muted text-lg">
                    {t('vpos.safePayment.description')}
                </p>
            </Band>
            <SupportBand
                description={t('vpos.communication.description')}
                id="support"
                image={{
                    alt: t('vpos.communication.imageAlt'),
                    height: 1529,
                    src: '/images/vpos-3.webp',
                    width: 894,
                }}
                subTitle={t.rich('vpos.communication.subTitle', {
                    span: accent,
                })}
                title={t('vpos.communication.title')}
            />
            <LazyVposForm siteKey={env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} />
            <Band
                heading={t.rich('vpos.cost.title', { span: accentOnNewLine })}
                icon={<Percent aria-hidden className="size-10" />}
                id="cost"
                image={{
                    alt: t('vpos.cost.imageAlt'),
                    height: 761,
                    src: '/images/vpos-2.jpg',
                    width: 1365,
                }}>
                <p className="text-muted text-lg">
                    {t('vpos.cost.description')}
                </p>
            </Band>
            <JsonLd
                data={breadcrumbJsonLd(env, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.vpos'), path: '/vpos' },
                ])}
            />
        </>
    )
}
