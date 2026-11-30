import type { ReactElement } from 'react'

import { z } from 'zod'

import { Notice, type NoticeCopy } from '../components/Notice'
import { baseSchema } from '../schema'

export const schema = baseSchema.extend({
    name: z.string(),
})

type Props = z.infer<typeof schema>

const copy = ({ name }: Props): NoticeCopy => ({
    en: {
        subTitle: (
            <>
                Happy Birthday ''{name}''. Wishing you many more happy years.🥳
                <br />
                We wish you and your loved ones healthy, peaceful, and happy
                years ahead.
            </>
        ),
        title: <>Happy Birthday {name}</>,
    },
    tr: {
        subTitle: (
            <>
                İyi ki doğdun ''{name}'' nice mutlu yaşlara.🥳
                <br />
                Yeni yaşında sana sevdiklerinle birlikte sağlıklı, huzurlu ve
                mutlu yıllar dileriz.
            </>
        ),
        title: <>Doğum Günün Kutlu Olsun {name}</>,
    },
})

export default function HappyBirthday(props: Props): ReactElement {
    return (
        <Notice
            icon={{
                path: '77209711-52dd-470d-ba58-8ff7e51447ff/160x160.png',
                width: 34,
            }}
            lang={props.lang}
            {...copy(props)[props.lang]}
        />
    )
}

HappyBirthday.PreviewProps = {
    lang: 'tr',
    name: 'Ayşe',
} satisfies Props
