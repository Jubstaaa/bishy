import type { ReactElement } from 'react'

import { homeMetadata, HomePage } from '@/routes/home'

export const metadata = homeMetadata('tr')

export default function Page(): ReactElement {
    return <HomePage locale="tr" />
}
