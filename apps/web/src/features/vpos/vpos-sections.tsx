import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import { MaskIcon } from '@/features/product/mask-icon'
import { accent, accentOnNewLine } from '@/features/product/rich-text'
import { PhotoPanel, ShowcaseCard } from '@/features/product/showcase-card'

export function VposCost(): ReactElement {
    const t = getTranslator()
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
            <PhotoPanel
                alt={t('vpos.cost.imageAlt')}
                className="lg:col-span-7"
                position="object-right"
                src="/images/vpos-2.jpg"
            />
        </div>
    )
}

export function VposHighlights(): ReactElement {
    const t = getTranslator()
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
                image={{
                    alt: t('vpos.communication.imageAlt'),
                    height: 1529,
                    src: '/images/vpos-3.webp',
                    width: 894,
                }}
                split
                title={t('vpos.communication.title')}>
                <p className="font-semibold tracking-wide">
                    {t.rich('vpos.communication.subTitle', {
                        span: accent,
                    })}
                </p>
            </ShowcaseCard>
        </div>
    )
}
