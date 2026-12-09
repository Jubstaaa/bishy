import type { ReactElement } from 'react'

import { payWithLinkMetadata, PayWithLinkPage } from '@/routes/pay-with-link'

export const metadata = payWithLinkMetadata('tr')

export default function Page(): ReactElement {
    return <PayWithLinkPage locale="tr" />
}
