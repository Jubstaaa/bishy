import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import { AnimatedCard } from '@/components/motion/AnimatedCard'
import { DragIcon } from '@/features/landing/DragIcon'

interface Solution {
    color: string
    href?: string
    icon: string
    key:
        | 'bulk'
        | 'cashback'
        | 'link'
        | 'physicalPos'
        | 'safe'
        | 'transfer'
        | 'virtualCard'
        | 'virtualPos'
        | 'wallet'
}

const SOLUTIONS: readonly Solution[] = [
    { color: 'text-brand', icon: 'icon-[ph--wallet-duotone]', key: 'wallet' },
    {
        color: 'text-solution-green',
        icon: 'icon-[ph--money-duotone]',
        key: 'transfer',
    },
    {
        color: 'text-solution-purple',
        href: '/pay-with-link',
        icon: 'icon-[ph--link-duotone]',
        key: 'link',
    },
    {
        color: 'text-solution-purple',
        href: '/vpos',
        icon: 'icon-[ph--mouse-fill]',
        key: 'virtualPos',
    },
    {
        color: 'text-solution-pink',
        href: '/cashback',
        icon: 'icon-[ph--money-wavy-fill]',
        key: 'cashback',
    },
    {
        color: 'text-solution-orange',
        href: '/vpos',
        icon: 'icon-[ph--handbag-fill]',
        key: 'physicalPos',
    },
    {
        color: 'text-brand',
        href: '/bishy-card',
        icon: 'icon-[ph--cardholder-fill]',
        key: 'virtualCard',
    },
    {
        color: 'text-solution-green',
        icon: 'icon-[ph--shield-check-duotone]',
        key: 'safe',
    },
    {
        color: 'text-solution-purple',
        icon: 'icon-[ph--users-three-fill]',
        key: 'bulk',
    },
]

export function PaymentSolutions(): ReactElement {
    const t = getTranslator()
    return (
        <section
            aria-labelledby="solutions"
            className="container mx-auto flex flex-col items-center justify-center gap-10 px-4 md:px-8">
            <div className="flex flex-col items-center justify-center gap-5">
                <DragIcon icon="icon-[ph--credit-card-duotone]" />
                <h2
                    className="text-ui-primary relative block text-center text-4xl font-medium lg:text-5xl"
                    id="solutions">
                    {t('home.solutions.title')}
                </h2>
            </div>
            <ul className="grid w-full grid-cols-1 gap-5 lg:grid-cols-3">
                {SOLUTIONS.map(({ color, href, icon, key }) => (
                    <li className="flex" key={key}>
                        <AnimatedCard
                            cardClassName="gap-3 p-4 pb-7"
                            className="w-full"
                            href={href}>
                            <h3 className="flex items-center gap-1.5 text-xl font-medium">
                                <span
                                    aria-hidden
                                    className={`${icon} ${color} size-6`}
                                />
                                {t(`home.solutions.items.${key}.title`)}
                            </h3>
                            <p className="text-ui-secondary relative block w-full text-base">
                                {t(`home.solutions.items.${key}.description`)}
                            </p>
                        </AnimatedCard>
                    </li>
                ))}
            </ul>
        </section>
    )
}
