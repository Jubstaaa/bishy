import type { Locale } from '@bishy/i18n'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n/catalog'

import { MaskIcon } from '@/features/product/mask-icon'
import { accent, accentOnNewLine } from '@/features/product/rich-text'
import { MockPanel, ShowcaseCard } from '@/features/product/showcase-card'
import { SettlementMock, SupportMock } from '@/features/product/ui-mocks'

export function VposCost({ locale }: { locale: Locale }): ReactElement {
    const t = getTranslator(locale)
    return (
        <div className="container mx-auto grid grid-cols-1 gap-5 px-4 md:px-8 lg:grid-cols-12">
            <ShowcaseCard
                className="lg:col-span-5"
                description={t('vpos.cost.description')}
                icon={<MaskIcon name="bar-chart-square-down" size="size-8" />}
                title={t.rich('vpos.cost.title', {
                    span: accentOnNewLine,
                })}
            />
            <MockPanel className="lg:col-span-7">
                <SettlementMock locale={locale} />
            </MockPanel>
        </div>
    )
}

export function VposHighlights({ locale }: { locale: Locale }): ReactElement {
    const t = getTranslator(locale)
    return (
        <div className="container mx-auto grid grid-cols-1 gap-5 px-4 md:px-8 lg:grid-cols-12">
            <ShowcaseCard
                className="lg:col-span-7"
                description={t('vpos.advantages.description')}
                image={{
                    alt: t('vpos.advantages.imageAlt'),
                    height: 2525,
                    src: '/images/vpos-1.webp',
                    width: 1293,
                }}
                title={t('vpos.advantages.title')}
            />
            <ShowcaseCard
                className="lg:col-span-5"
                description={t('vpos.safePayment.description')}
                icon={
                    <span
                        aria-hidden
                        className="icon-[ph--shield-check-fill] size-8"
                    />
                }
                title={t('vpos.safePayment.title')}
            />
            <ShowcaseCard
                className="lg:col-span-12"
                description={t('vpos.communication.description')}
                split
                title={t('vpos.communication.title')}
                visual={<SupportMock locale={locale} />}>
                <p className="font-semibold tracking-wide">
                    {t.rich('vpos.communication.subTitle', {
                        span: accent,
                    })}
                </p>
            </ShowcaseCard>
        </div>
    )
}
