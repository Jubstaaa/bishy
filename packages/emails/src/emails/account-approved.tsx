import type { ReactElement } from 'react'
import type { z } from 'zod'

import { Notice, type NoticeCopy } from '../components/notice'
import { baseSchema } from '../schema'

export const schema = baseSchema.extend({})

type Props = z.infer<typeof schema>

const copy = (): NoticeCopy => ({
    en: {
        subTitle:
            'Your account has been successfully verified. We are now ready to offer you more at every step. Start exploring your exclusive world right away.',
        title: 'Your Account Has Been Successfully Verified',
    },
    tr: {
        subTitle:
            'Hesabın başarıyla doğrulandı. Şimdi her adımda sana daha fazlasını sunmaya hazırız. Ayrıcaklı dünyanı keşfetmeye hemen başla.',
        title: 'Hesabın Başarıyla Doğrulandı',
    },
})

export default function AccountApproved(props: Props): ReactElement {
    return (
        <Notice
            icon={{
                path: '8a73b7a0-9a82-4f88-9dcf-e4256d9792b2/160x160.png',
                width: 30,
            }}
            lang={props.lang}
            {...copy()[props.lang]}
        />
    )
}

AccountApproved.PreviewProps = {
    lang: 'tr',
} satisfies Props
