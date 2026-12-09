import type { Locale } from '@bishy/i18n'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n/catalog'
import { Card } from '@bishy/ui/components/card'
import Image from 'next/image'

import type { Brand } from '@/features/home/brands'

const LIST_LIMIT = 4

export function CashbackFeature({
    brands,
    locale,
}: {
    brands: readonly Brand[]
    locale: Locale
}): ReactElement {
    const t = getTranslator(locale)
    return (
        <section aria-labelledby="cashback-title">
            <div className="mx-auto max-w-7xl px-6">
                <h2
                    className="max-w-4xl text-4xl font-medium tracking-tight text-balance text-muted-foreground"
                    id="cashback-title">
                    <span className="text-foreground">
                        {t('home.cashback.title')}
                    </span>{' '}
                    {t('home.cashback.subtitle')}
                </h2>
                <div className="mt-8 grid gap-6 md:mt-16 md:grid-cols-2 md:gap-3 lg:grid-cols-3">
                    <Card className="relative aspect-3/2 gap-0 overflow-hidden border-0 bg-linear-to-br from-sky-500 to-blue-700 p-0 text-white lg:col-span-2">
                        <p className="relative z-10 max-w-md p-8 text-lg text-balance text-white/80">
                            <span className="font-medium text-white">
                                {t('home.cashback.photo.strong')}
                            </span>{' '}
                            {t('home.cashback.photo.body')}
                        </p>
                        <PaymentReceipt brand={brands[0]} locale={locale} />
                    </Card>
                    <Card className="relative min-h-96 gap-0 overflow-hidden p-0">
                        <p className="relative z-10 max-w-sm p-8 text-lg text-balance text-muted-foreground">
                            <span className="font-medium text-foreground">
                                {t('home.cashback.list.strong')}
                            </span>{' '}
                            {t('home.cashback.list.body')}
                        </p>
                        <BrandList
                            brands={brands.slice(0, LIST_LIMIT)}
                            locale={locale}
                        />
                    </Card>
                </div>
            </div>
        </section>
    )
}

function BrandList({
    brands,
    locale,
}: {
    brands: readonly Brand[]
    locale: Locale
}): ReactElement {
    const t = getTranslator(locale)
    return (
        <div className="mx-auto mt-auto w-10/12 rounded-t-[2.5rem] border border-b-0 bg-background/60 px-3 pt-3 mask-b-from-80%">
            <ul className="flex flex-col gap-2 rounded-t-[2rem] bg-background p-3 shadow-xl ring ring-foreground/5">
                {brands.map(brand => (
                    <li
                        className="flex items-center gap-3 rounded-2xl bg-card p-2 pr-4"
                        key={brand.id}>
                        <Image
                            alt=""
                            className="h-11 w-24 rounded-xl bg-white object-cover"
                            height={96}
                            src={brand.logo}
                            width={96}
                        />
                        <span className="min-w-0 flex-1 truncate text-sm font-medium">
                            {brand.title}
                        </span>
                        <span className="text-right">
                            <span className="block text-xs text-muted-foreground">
                                {t('home.cashback.discount')}
                            </span>
                            <span className="block text-sm font-semibold text-primary-ink">
                                {brand.discount}
                            </span>
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    )
}

function PaymentReceipt({
    brand,
    locale,
}: {
    brand: Brand | undefined
    locale: Locale
}): ReactElement {
    const t = getTranslator(locale)
    return (
        <div
            aria-hidden
            className="absolute right-8 bottom-0 w-72 rounded-t-3xl bg-white p-6 text-zinc-950 shadow-2xl md:right-16">
            <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-sky-500 text-white">
                <span className="icon-[lucide--check] size-7" />
            </span>
            <p className="mt-4 text-center text-sm text-zinc-500">
                {t('home.cashback.receipt.paid')}
            </p>
            <p className="text-center text-3xl font-semibold tracking-tight">
                {t('home.cashback.receipt.amount')}
            </p>
            <p className="mt-5 flex items-center justify-between border-t border-dashed border-zinc-200 pt-4 text-sm">
                <span className="truncate text-zinc-500">
                    {brand?.title ?? t('home.cashback.discount')}
                </span>
                <span className="font-semibold text-sky-700">
                    {t('home.cashback.receipt.back')}
                </span>
            </p>
            <div className="mt-4 h-16 rounded-xl bg-[repeating-linear-gradient(90deg,#0a0a0a_0_2px,transparent_2px_5px,#0a0a0a_5px_6px,transparent_6px_9px)] opacity-80" />
        </div>
    )
}
