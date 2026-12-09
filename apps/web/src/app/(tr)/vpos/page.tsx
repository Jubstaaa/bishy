import type { ReactElement } from 'react'

import { vposMetadata, VposPage } from '@/routes/vpos'

export const metadata = vposMetadata('tr')

export default function Page(): ReactElement {
    return <VposPage locale="tr" />
}
