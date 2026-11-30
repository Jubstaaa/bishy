import { PageHeader } from '@bishy/dashboard'

import { t } from '@/copy'
import { PageTitle } from '@/shell/PageTitle'

const BASE_URL = 'https://bishy.com.tr'

const AGREEMENTS = [
    ['wallet', '/vepara-docs/bireysel-cuzdan-sozlesmesi'],
    ['kvkk', '/vepara-docs/kvkk-aydinlatma'],
    ['explicitConsent', '/vepara-docs/acik-riza-metni'],
    ['commercialConsent', '/vepara-docs/ticari-elektronik-ileti-izni'],
    ['wheel', '/docs/cark-genel-kosullar'],
    ['market', '/docs/bishy-market-kullanim-kosullari'],
    ['points', '/docs/bishy-puanlar-ve-kazanma-sartlari'],
] as const

export function AgreementsPage() {
    return (
        <div className="flex max-w-md flex-col gap-6">
            <PageTitle title={t('customer.account.agreements.title')} />
            <PageHeader
                description={t('customer.account.agreements.description')}
                title={t('customer.account.agreements.title')}
            />
            <ul className="flex flex-col gap-3">
                {AGREEMENTS.map(([key, path]) => (
                    <li key={key}>
                        <a
                            className="rounded font-medium text-primary underline outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            href={`${BASE_URL}${path}`}
                            rel="noreferrer"
                            target="_blank">
                            {t(`customer.account.agreements.items.${key}`)}{' '}
                            <span className="text-sm text-muted-foreground">
                                {t('customer.account.agreements.opensInNewTab')}
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    )
}
