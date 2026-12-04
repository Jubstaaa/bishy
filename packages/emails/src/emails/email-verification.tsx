import type { ReactElement } from 'react'

import { z } from 'zod'

import { Notice, type NoticeCopy } from '../components/notice'
import { baseSchema } from '../schema'

export const schema = baseSchema.extend({
    name: z.string(),
    otp_code: z.string(),
})

type Props = z.infer<typeof schema>

const copy = ({ name }: Props): NoticeCopy => ({
    en: {
        subTitle: (
            <>
                Dear {name},<br />
                <br />
                We are very happy that you have created an account. You can
                start enjoying all the benefits by verifying your email address.
            </>
        ),
        title: 'Verify Your Email Address',
    },
    tr: {
        subTitle: (
            <>
                Sevgili {name},<br />
                <br />
                Hesabını oluşturduğun için çok mutluyuz. E-posta adresini
                doğrulayarak tüm avantajlardan yararlanmaya hemen
                başlayabilirsin.
            </>
        ),
        title: 'E-Posta Adresini Doğrula',
    },
})

export default function EmailVerification(props: Props): ReactElement {
    return (
        <Notice
            icon={{
                path: '76eaf652-7c96-4795-8071-149b75dba971/322x412.png',
                width: 30,
            }}
            lang={props.lang}
            otpCode={props.otp_code}
            {...copy(props)[props.lang]}
        />
    )
}

EmailVerification.PreviewProps = {
    lang: 'tr',
    name: 'Ayşe',
    otp_code: '123456',
} satisfies Props
