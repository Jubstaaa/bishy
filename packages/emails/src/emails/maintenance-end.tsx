import type { ReactElement } from 'react'
import type { z } from 'zod'

import { Notice, type NoticeCopy } from '../components/Notice'
import { baseSchema } from '../schema'

export const schema = baseSchema.extend({})

type Props = z.infer<typeof schema>

const copy = (): NoticeCopy => ({
    en: {
        subTitle: (
            <>
                Dear User,
                <br />
                <br />
                Our scheduled maintenance work, carried out to provide you with
                a better experience by making general performance improvements,
                has been completed. We wish you a pleasant use.
            </>
        ),
        title: 'Maintenance Completed',
    },
    tr: {
        subTitle: (
            <>
                Sevgili Kullanıcımız,
                <br />
                <br />
                Sizin için daha iyi bir deneyim sunmak adına genel performans
                iyileştirmeleri yaparak, sistemlerimizde gerçekleştirdiğimiz
                anlık bakım çalışmamız tamamlanmıştır. Keyifli kullanımlar
                dileriz.
            </>
        ),
        title: 'Bakım Çalışmamız Tamamlandı',
    },
})

export default function MaintenanceEnd(props: Props): ReactElement {
    return (
        <Notice
            icon={{
                path: '783a33fd-a787-4b37-b78c-b2ea0358bb9f/160x160.png',
                width: 80,
            }}
            lang={props.lang}
            {...copy()[props.lang]}
        />
    )
}

MaintenanceEnd.PreviewProps = {
    lang: 'tr',
} satisfies Props
