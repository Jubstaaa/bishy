import type { ReactElement } from 'react'

import { cashbackMetadata, CashbackPage } from '@/routes/cashback'

export const metadata = cashbackMetadata('en')

export default function Page(): ReactElement {
    return <CashbackPage locale="en" />
}
