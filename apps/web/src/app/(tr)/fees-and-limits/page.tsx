import type { ReactElement } from 'react'

import {
    feesAndLimitsMetadata,
    FeesAndLimitsPage,
} from '@/routes/fees-and-limits'

export const metadata = feesAndLimitsMetadata('tr')

export default function Page(): ReactElement {
    return <FeesAndLimitsPage locale="tr" />
}
