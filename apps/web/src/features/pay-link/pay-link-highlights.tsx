import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import { Button } from '@bishy/ui/components/button'
import Link from 'next/link'

import { GLOW_BUTTON } from '@/components/layout/surfaces'
import { MaskIcon } from '@/features/product/mask-icon'
import { accent, accentOnNewLine } from '@/features/product/rich-text'
import { PhotoPanel, ShowcaseCard } from '@/features/product/showcase-card'

const REASONS = ['fast', 'safe', 'flexible', 'price'] as const

export function PayLinkHighlights({ form }: { form: string }): ReactElement {
    const t = getTranslator()
    return (
        <div className="container mx-auto grid grid-cols-1 gap-5 px-4 md:px-8 lg:grid-cols-12">
            <ShowcaseCard
                className="lg:col-span-7"
                title={t.rich('payLink.reasons.title', { span: accent })}>
                <ul className="grid gap-5 pt-2 sm:grid-cols-2">
                    {REASONS.map(key => (
                        <li className="flex gap-3" key={key}>
                            <span
                                aria-hidden
                                className="mt-0.5 icon-[lucide--circle-check] size-5 shrink-0 text-glow"
                            />
                            <p className="flex flex-col gap-1">
                                <span className="font-semibold">
                                    {t(`payLink.reasons.items.${key}.title`)}
                                </span>
                                <span className="text-muted-foreground">
                                    {t(
                                        `payLink.reasons.items.${key}.description`
                                    )}
                                </span>
                            </p>
                        </li>
                    ))}
                </ul>
            </ShowcaseCard>
            <ShowcaseCard
                className="lg:col-span-5"
                description={t('payLink.safePayment.description')}
                icon={<MaskIcon name="digital" size="size-8" />}
                title={t.rich('payLink.safePayment.title', {
                    span: accent,
                })}
            />
            <ShowcaseCard
                className="lg:col-span-5"
                description={t('payLink.cost.description')}
                icon={
                    <span
                        aria-hidden
                        className="icon-[solar--link-circle-linear] size-8"
                    />
                }
                title={t.rich('payLink.cost.title', {
                    span: accentOnNewLine,
                })}>
                <Button
                    asChild
                    className={`${GLOW_BUTTON} mt-2 self-start`}
                    size="lg">
                    <Link href={form}>{t('payLink.cost.button')}</Link>
                </Button>
            </ShowcaseCard>
            <PhotoPanel
                alt={t('payLink.cost.imageAlt')}
                className="lg:col-span-7"
                src="/images/pay_with_link-2.webp"
            />
            <ShowcaseCard
                className="lg:col-span-12"
                description={t('payLink.communication.description')}
                image={{
                    alt: t('payLink.communication.imageAlt'),
                    height: 1529,
                    src: '/images/vpos-3.webp',
                    width: 894,
                }}
                split
                title={t.rich('payLink.communication.title', {
                    span: accent,
                })}>
                <p className="font-semibold tracking-wide">
                    {t.rich('payLink.communication.subTitle', {
                        span: accent,
                    })}
                </p>
            </ShowcaseCard>
        </div>
    )
}
