import type { Locale } from '@bishy/i18n'
import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n/catalog'
import { Button } from '@bishy/ui/components/button'
import Link from 'next/link'

import { GLOW_BUTTON } from '@/components/layout/surfaces'
import { JsonLd } from '@/components/seo/json-ld'
import { getEnv } from '@/env'
import { PayLinkHighlights } from '@/features/pay-link/pay-link-highlights'
import { ProductHero } from '@/features/product/product-hero'
import { glowOnNewLine } from '@/features/product/rich-text'
import { StepRail } from '@/features/product/step-rail'
import { PayLinkMock } from '@/features/product/ui-mocks'
import { localePath } from '@/i18n/locale-path'
import { breadcrumbJsonLd } from '@/lib/jsonld'
import { pageMetadata } from '@/lib/metadata'

const STEPS = [
    { icon: 'icon-[solar--link-circle-linear]', key: 'create' },
    { icon: 'icon-[gridicons--share-ios]', key: 'share' },
    { icon: 'icon-[ph--money-wavy]', key: 'collect' },
] as const
const FORM = '/vpos#form'

export function payWithLinkMetadata(locale: Locale): Metadata {
    const t = getTranslator(locale)
    return pageMetadata({
        description: t('meta.payLinkDescription'),
        locale,
        path: '/pay-with-link',
        title: t('nav.payLink'),
    })
}

export function PayWithLinkPage({ locale }: { locale: Locale }): ReactElement {
    const t = getTranslator(locale)
    const env = getEnv()
    return (
        <div className="flex flex-col gap-24 pb-8 md:gap-32">
            <ProductHero
                action={
                    <Button asChild className={GLOW_BUTTON} size="lg">
                        <Link href={localePath(locale, FORM)}>
                            {t('payLink.hero.button')}
                            <span
                                aria-hidden
                                className="icon-[lucide--arrow-right] size-5"
                            />
                        </Link>
                    </Button>
                }
                description={t('payLink.hero.description')}
                title={t.rich('payLink.hero.title', { span: glowOnNewLine })}
                titleId="pay-link-title"
                visual={<PayLinkMock locale={locale} />}
            />
            <StepRail
                heading={t('payLink.steps.heading')}
                id="pay-link-steps"
                steps={STEPS.map(({ icon, key }) => ({
                    description: t(`payLink.steps.items.${key}.description`),
                    icon: <span aria-hidden className={`${icon} size-7`} />,
                    title: t(`payLink.steps.items.${key}.title`),
                }))}
            />
            <PayLinkHighlights
                form={localePath(locale, FORM)}
                locale={locale}
            />
            <JsonLd
                data={breadcrumbJsonLd(env, locale, [
                    { name: t('nav.home'), path: '/' },
                    { name: t('nav.payLink'), path: '/pay-with-link' },
                ])}
            />
        </div>
    )
}
