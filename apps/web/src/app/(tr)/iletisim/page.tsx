import type { ReactElement } from 'react'

import { contactMetadata, ContactPage } from '@/routes/contact'

export const metadata = contactMetadata('tr')

export default function Page(): ReactElement {
    return <ContactPage locale="tr" />
}
