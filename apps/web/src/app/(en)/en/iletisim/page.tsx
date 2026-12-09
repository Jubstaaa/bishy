import type { ReactElement } from 'react'

import { contactMetadata, ContactPage } from '@/routes/contact'

export const metadata = contactMetadata('en')

export default function Page(): ReactElement {
    return <ContactPage locale="en" />
}
