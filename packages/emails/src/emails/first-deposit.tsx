import type { ReactElement } from 'react'

import { z } from 'zod'

import { Notice } from '../components/notice'
import { baseSchema } from '../schema'

export const schema = baseSchema.extend({
    sub_title: z.string(),
    title: z.string(),
})

type Props = z.infer<typeof schema>

export default function FirstDeposit({
    lang,
    sub_title,
    title,
}: Props): ReactElement {
    return (
        <Notice
            icon={{
                path: '68a3948c-16aa-43fe-9e41-ab7138c55d90/521x729.png',
                width: 87,
            }}
            lang={lang}
            subTitle={sub_title}
            title={title}
        />
    )
}

FirstDeposit.PreviewProps = {
    lang: 'tr',
    sub_title: 'Alt başlık metni',
    title: 'Başlık',
} satisfies Props
