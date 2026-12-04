import type { ReactElement } from 'react'

import { z } from 'zod'

import { Notice, type NoticeCopy } from '../components/notice'
import { baseSchema } from '../schema'

export const schema = baseSchema.extend({
    name: z.string(),
    request_number: z.string(),
})

type Props = z.infer<typeof schema>

const copy = ({ name, request_number }: Props): NoticeCopy => ({
    en: {
        subTitle: (
            <>
                Dear {name},<br />
                <br />
                We are sorry for the situation you have experienced regarding
                your request numbered {request_number}. The necessary
                investigations and checks have been initiated quickly. We will
                get back to you as soon as possible. If you have any other
                issues during this process, you can contact us at 444 27 49 or
                support@bishy.com.tr.
                <br />
                Thank you for your understanding.
            </>
        ),
        title: 'We Have Received Your Request',
    },
    tr: {
        subTitle: (
            <>
                Sevgili {name},<br />
                <br />
                {request_number} numaralı talebin için yaşadığın durumdan dolayı
                üzgün olduğumuzu belirtmek isteriz. Konuyla ilgili gerekli
                incelemeler ve kontroller hızla başlatılmıştır. En kısa sürede
                sana dönüş yapacağız. Bu süreçte farklı bir sorun olması halinde
                444 27 49 numaralı telefondan veya destek@bishy.com.tr mail
                adresimizden bize ulaşabilirsin.
                <br />
                Anlayışın için teşekkür ederiz.
            </>
        ),
        title: 'Talebini Aldık',
    },
})

export default function Feedback(props: Props): ReactElement {
    return (
        <Notice
            icon={{
                path: '8d8abbfc-86c9-4c43-9c69-e7ce188ac63f/160x160.png',
                width: 30,
            }}
            lang={props.lang}
            {...copy(props)[props.lang]}
        />
    )
}

Feedback.PreviewProps = {
    lang: 'tr',
    name: 'Ayşe',
    request_number: '2026-0042',
} satisfies Props
