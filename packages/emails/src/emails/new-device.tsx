import type { ReactElement } from 'react'

import { z } from 'zod'

import { Notice, type NoticeCopy } from '../components/notice'
import { baseSchema } from '../schema'

export const schema = baseSchema.extend({
    name: z.string(),
    url: z.string(),
})

type Props = z.infer<typeof schema>

const copy = ({ name, url }: Props): NoticeCopy => ({
    en: {
        button: { href: url, text: 'Not Me' },
        subTitle: (
            <>
                Dear {name},<br />
                <br />
                We have detected a login to your account from a new device. If
                this login is not yours, you can take immediate action to secure
                your account.
            </>
        ),
        title: 'New Device Login',
    },
    tr: {
        button: { href: url, text: 'Ben Değilim' },
        subTitle: (
            <>
                Sevgili {name},<br />
                <br />
                Hesabına yeni bir cihazdan giriş yapıldığını tespit ettik. Bu
                giriş sana ait değilse, hesabını güvence altına almak için hemen
                önlem alabilirsin.
            </>
        ),
        title: 'Yeni Cihaz Girişi',
    },
})

export default function NewDevice(props: Props): ReactElement {
    return (
        <Notice
            icon={{
                path: '193762dc-7685-442e-84c3-d3a5924622cc/160x160.png',
                width: 30,
            }}
            lang={props.lang}
            {...copy(props)[props.lang]}
        />
    )
}

NewDevice.PreviewProps = {
    lang: 'tr',
    name: 'Ayşe',
    url: 'https://bishy.com.tr/report/authorization/device-id',
} satisfies Props
