import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import { buttonClassName } from '@bishy/ui/kit'

import { card } from '@/components/variants'
import { SOCIAL_LINKS } from '@/site/navigation'

const t = getTranslator()

const MAP_URL = 'https://maps.app.goo.gl/7dei9fmyjD2nLHfN9'
const LINK = 'text-lg text-center'
const SOCIAL_BUTTON = buttonClassName({
    className:
        'size-8 min-w-8 rounded-full bg-black p-0 text-white hover:bg-black/80 md:size-8',
    color: 'tertiary',
    size: 'sm',
})
const SOCIAL_ICONS: Record<string, string> = {
    Facebook: 'icon-[fa6-brands--facebook-f]',
    Instagram: 'icon-[fa6-brands--instagram]',
    LinkedIn: 'icon-[fa6-brands--linkedin-in]',
    X: 'icon-[fa6-brands--x-twitter]',
    YouTube: 'icon-[fa6-brands--youtube]',
}

export function ContactDetails(): ReactElement {
    return (
        <aside aria-labelledby="reach" className={card('p-6 lg:p-11')}>
            <div className="flex flex-col items-start justify-start gap-5 lg:gap-6">
                <h2
                    className="w-full pb-2 text-center text-3xl font-bold"
                    id="reach">
                    {t('contact.reach')}
                </h2>
                <address className="flex flex-col items-center gap-3 not-italic">
                    <a
                        className={`${LINK} font-bold`}
                        href={`tel:${t('contact.phoneNumber').replaceAll(' ', '')}`}
                        rel="noreferrer"
                        target="_blank">
                        {t('contact.phoneNumber')}
                    </a>
                    <a
                        className={`${LINK} font-bold`}
                        href={`mailto:${t('contact.emailAddress')}`}
                        rel="noreferrer"
                        target="_blank">
                        {t('contact.emailAddress')}
                    </a>
                    <a
                        className={`${LINK} font-medium`}
                        href={MAP_URL}
                        rel="noreferrer"
                        target="_blank">
                        {t('contact.address')}
                    </a>
                </address>
                <ul className="flex w-full items-center justify-center gap-1.5">
                    {SOCIAL_LINKS.map(item => (
                        <li key={item.name}>
                            <a
                                aria-label={item.name}
                                className={SOCIAL_BUTTON}
                                href={item.href}
                                rel="noreferrer"
                                target="_blank">
                                <span
                                    aria-hidden
                                    className={`${SOCIAL_ICONS[item.name] ?? ''} size-4 text-white`}
                                />
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </aside>
    )
}
