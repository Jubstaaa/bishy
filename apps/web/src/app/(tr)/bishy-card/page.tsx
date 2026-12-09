import type { ReactElement } from 'react'

import { bishyCardMetadata, BishyCardPage } from '@/routes/bishy-card'

export const metadata = bishyCardMetadata('tr')

export default function Page(): ReactElement {
    return <BishyCardPage locale="tr" />
}
