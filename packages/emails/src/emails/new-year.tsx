import type { ReactElement } from 'react'

import { z } from 'zod'

import { Notice } from '../components/notice'
import { baseSchema } from '../schema'

export const schema = baseSchema.extend({
    sub_title: z.string(),
    title: z.string(),
})

type Props = z.infer<typeof schema>

export default function NewYear({
    lang,
    sub_title,
    title,
}: Props): ReactElement {
    return (
        <Notice
            icon={{
                path: 'd0abbdf7-fbdb-4aa1-8c04-19702203463e/160x160.png',
                width: 120,
            }}
            lang={lang}
            subTitle={sub_title}
            title={title}
        />
    )
}

NewYear.PreviewProps = {
    lang: 'tr',
    sub_title: 'Alt başlık metni',
    title: 'Başlık',
} satisfies Props
