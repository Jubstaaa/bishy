import type { ReactElement } from 'react'

import { cashbackMetadata, CashbackPage } from '@/routes/cashback'

export const metadata = cashbackMetadata('tr')

export default function Page(): ReactElement {
    return <CashbackPage locale="tr" />
}
