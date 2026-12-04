import type { ReactElement } from 'react'

import { z } from 'zod'

import { Notice, type NoticeCopy } from '../components/notice'
import { baseSchema } from '../schema'

export const schema = baseSchema.extend({
    name: z.string(),
})

type Props = z.infer<typeof schema>

const copy = ({ name }: Props): NoticeCopy => ({
    en: {
        subTitle: (
            <>
                Dear {name},<br />
                <br />
                Your account has been blocked due to multiple incorrect password
                attempts for your security. If you don't remember your password
                or have any other issues, you can contact us at
                support@bishy.com.tr or call us at 444 27 49.
            </>
        ),
        title: 'Your Account Has Been Blocked',
    },
    tr: {
        subTitle: (
            <>
                Sevgili {name},<br />
                <br />
                Hesabına birden fazla yanlış şifre girişi yapıldığı için
                güvenliğin adına hesabın bloke edildi. Şifreni hatırlamıyorsan
                veya başka bir sorun varsa, bize destek@bishy.com.tr mail
                adresimizden ya da 444 27 49 numaralı telefondan ulaşabilirsin.
            </>
        ),
        title: 'Hesabın Engellendi',
    },
})

export default function AccountBlocked(props: Props): ReactElement {
    return (
        <Notice
            icon={{
                path: 'a98f7387-d7aa-4d85-b4dc-58c25a9cade3/160x160.png',
                width: 30,
            }}
            lang={props.lang}
            {...copy(props)[props.lang]}
        />
    )
}

AccountBlocked.PreviewProps = {
    lang: 'tr',
    name: 'Ayşe',
} satisfies Props
