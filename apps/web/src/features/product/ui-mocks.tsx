import type { Locale } from '@bishy/i18n'
import type { ReactElement, ReactNode } from 'react'

import { getTranslator } from '@bishy/i18n/catalog'

const PANEL = 'rounded-2xl bg-background p-5 shadow-xl ring ring-foreground/5'

const INSTALLMENTS = ['single', 'three', 'six'] as const

export function CheckoutMock({ locale }: { locale: Locale }): ReactElement {
    const t = getTranslator(locale)
    return (
        <Stage>
            <div className={`${PANEL} w-full max-w-sm p-6`}>
                <p className="flex items-center justify-between text-sm">
                    <span className="font-semibold">
                        {t('mocks.checkout.store')}
                    </span>
                    <span className="flex items-center gap-1 text-muted-foreground">
                        <span className="icon-[lucide--lock] size-3.5" />
                        {t('mocks.checkout.secure')}
                    </span>
                </p>
                <p className="mt-6 text-sm text-muted-foreground">
                    {t('mocks.checkout.total')}
                </p>
                <p className="text-4xl font-semibold tracking-tight">
                    {t('mocks.checkout.amount')}
                </p>
                <p className="mt-6 text-xs text-muted-foreground">
                    {t('mocks.checkout.cardLabel')}
                </p>
                <p className="mt-1 flex items-center justify-between rounded-xl border px-4 py-3 font-mono text-sm">
                    {t('mocks.checkout.card')}
                    <span className="icon-[logos--mastercard] size-6" />
                </p>
                <p className="mt-4 text-xs text-muted-foreground">
                    {t('mocks.checkout.installments')}
                </p>
                <ul className="mt-1 grid grid-cols-3 gap-2 text-center text-sm">
                    {INSTALLMENTS.map((key, index) => (
                        <li
                            className={`rounded-xl border px-2 py-2 ${index === 1 ? 'border-primary bg-primary/10 font-semibold text-primary-ink' : ''}`}
                            key={key}>
                            {t(`mocks.checkout.options.${key}`)}
                        </li>
                    ))}
                </ul>
                <p className="mt-6 rounded-full bg-primary py-3 text-center font-semibold text-primary-foreground">
                    {t('mocks.checkout.pay')}
                </p>
            </div>
            <Toast
                className="-end-2 top-2 md:-end-8"
                icon="icon-[lucide--check]"
                label={t('mocks.checkout.approved')}
            />
        </Stage>
    )
}

export function PayLinkMock({ locale }: { locale: Locale }): ReactElement {
    const t = getTranslator(locale)
    return (
        <Stage>
            <div className="flex w-full max-w-sm flex-col gap-3">
                <p className="max-w-[85%] self-end rounded-2xl rounded-ee-md bg-primary px-4 py-3 text-sm text-primary-foreground shadow-lg">
                    {t('mocks.link.bubble')}
                </p>
                <div
                    className={`${PANEL} max-w-[85%] self-end rounded-ee-md p-0`}>
                    <div className="rounded-t-2xl bg-primary/10 px-4 py-5">
                        <p className="text-sm text-foreground/75">
                            {t('mocks.link.description')}
                        </p>
                        <p className="text-3xl font-semibold tracking-tight">
                            {t('mocks.link.amount')}
                        </p>
                    </div>
                    <p className="flex items-center gap-2 px-4 py-3 text-sm text-primary-ink">
                        <span className="icon-[lucide--link] size-4" />
                        {t('mocks.link.url')}
                    </p>
                </div>
                <div className={`${PANEL} mt-4 max-w-[85%]`}>
                    <p className="text-sm text-muted-foreground">
                        {t('mocks.link.description')}
                    </p>
                    <p className="mt-1 text-2xl font-semibold tracking-tight">
                        {t('mocks.link.amount')}
                    </p>
                    <p className="mt-4 rounded-full bg-primary py-2.5 text-center text-sm font-semibold text-primary-foreground">
                        {t('mocks.link.pay')}
                    </p>
                </div>
            </div>
            <Toast
                className="end-0 bottom-6"
                icon="icon-[lucide--check]"
                label={t('mocks.link.paid')}
            />
        </Stage>
    )
}

export function SupportMock({ locale }: { locale: Locale }): ReactElement {
    const t = getTranslator(locale)
    return (
        <div aria-hidden className={`${PANEL} w-full max-w-sm p-0`}>
            <p className="flex items-center gap-3 border-b px-5 py-4">
                <span className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <span className="icon-[lucide--headset] size-5" />
                </span>
                <span className="flex flex-col">
                    <span className="font-semibold">
                        {t('mocks.support.agent')}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <span className="size-2 rounded-full bg-emerald-500" />
                        {t('mocks.support.online')}
                    </span>
                </span>
            </p>
            <div className="flex flex-col gap-3 p-5 text-sm">
                <p className="max-w-[85%] self-end rounded-2xl rounded-ee-md bg-primary px-4 py-2.5 text-primary-foreground">
                    {t('mocks.support.question')}
                </p>
                <p className="max-w-[85%] rounded-2xl rounded-es-md bg-muted px-4 py-2.5">
                    {t('mocks.support.answer')}
                </p>
                <p className="max-w-[85%] self-end rounded-2xl rounded-ee-md bg-primary px-4 py-2.5 text-primary-foreground">
                    {t('mocks.support.thanks')}
                </p>
            </div>
        </div>
    )
}

function Stage({ children }: { children: ReactNode }): ReactElement {
    return (
        <div
            aria-hidden
            className="relative mx-auto grid w-full max-w-md place-items-center py-10 lg:max-w-lg">
            {children}
        </div>
    )
}

function Toast({
    className,
    icon,
    label,
}: {
    className: string
    icon: string
    label: string
}): ReactElement {
    return (
        <p
            className={`absolute flex items-center gap-2 rounded-full bg-background py-2 ps-2 pe-4 text-sm font-medium shadow-lg ring ring-foreground/5 ${className}`}>
            <span className="flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <span className={`${icon} size-4`} />
            </span>
            {label}
        </p>
    )
}

const SETTLEMENT = [
    { key: 'sale', tone: '' },
    { key: 'commission', tone: 'text-muted-foreground' },
] as const

export function SettlementMock({ locale }: { locale: Locale }): ReactElement {
    const t = getTranslator(locale)
    return (
        <div aria-hidden className={`${PANEL} w-full max-w-sm p-6`}>
            <p className="flex items-center justify-between text-sm">
                <span className="font-semibold">
                    {t('mocks.settlement.title')}
                </span>
                <span className="flex items-center gap-1 text-muted-foreground">
                    <span className="icon-[lucide--calendar-clock] size-4" />
                    {t('mocks.settlement.when')}
                </span>
            </p>
            <dl className="mt-6 flex flex-col gap-3 text-sm">
                {SETTLEMENT.map(({ key, tone }) => (
                    <div className="flex justify-between" key={key}>
                        <dt className="text-muted-foreground">
                            {t(`mocks.settlement.${key}`)}
                        </dt>
                        <dd className={tone}>
                            {t(`mocks.settlement.${key}Value`)}
                        </dd>
                    </div>
                ))}
                <div className="flex items-end justify-between border-t border-dashed pt-4">
                    <dt className="text-muted-foreground">
                        {t('mocks.settlement.net')}
                    </dt>
                    <dd className="text-3xl font-semibold tracking-tight text-primary-ink">
                        {t('mocks.settlement.netValue')}
                    </dd>
                </div>
            </dl>
        </div>
    )
}
