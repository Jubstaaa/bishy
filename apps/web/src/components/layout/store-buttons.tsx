import type { ReactElement } from 'react'

import { Button } from '@bishy/ui/components/button'

import { SITE_SETTINGS } from '@/site/site-settings'

const STORES = [
    {
        href: SITE_SETTINGS.stores.appStore,
        icon: 'icon-[mdi--apple]',
        name: 'App Store',
    },
    {
        href: SITE_SETTINGS.stores.playStore,
        icon: 'icon-[mdi--google-play]',
        name: 'Google Play',
    },
] as const

export function StoreButtons(): ReactElement {
    return (
        <div className="flex gap-3">
            {STORES.map(store =>
                store.href ? (
                    <Button
                        asChild
                        className="h-12 rounded-xl border-white/20 bg-white/5 px-4 text-white backdrop-blur hover:bg-white/10 hover:text-white"
                        key={store.name}
                        size="lg"
                        variant="outline">
                        <a href={store.href} rel="noreferrer" target="_blank">
                            <span
                                aria-hidden
                                className={`${store.icon} size-5`}
                            />
                            {store.name}
                        </a>
                    </Button>
                ) : null
            )}
        </div>
    )
}
