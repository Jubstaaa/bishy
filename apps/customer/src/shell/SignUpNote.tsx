import { STORE_LINKS } from '@bishy/content/stores'

import { t } from '@/copy'

const STORES = ['appStore', 'playStore'] as const

export function SignUpNote() {
    return (
        <p className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-center text-sm text-tertiary">
            <span className="w-full">{t('customer.login.signUp.note')}</span>
            {STORES.map(store => (
                <a
                    className="rounded font-semibold text-brand-secondary underline outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2"
                    href={STORE_LINKS[store]}
                    key={store}>
                    {t(`customer.login.signUp.${store}`)}
                </a>
            ))}
        </p>
    )
}
