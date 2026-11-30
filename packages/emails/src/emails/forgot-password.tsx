import type { ReactElement } from 'react'

import { z } from 'zod'

import { Notice, type NoticeCopy } from '../components/Notice'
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
                We have created a verification code for you to complete the
                necessary steps following your password reset request. Please
                use the code to complete the process.
            </>
        ),
        title: 'Create Your New Password',
    },
    tr: {
        subTitle: (
            <>
                Sevgili {name},<br />
                <br />
                Şifre sıfırlama talebin üzerine gerekli adımları tamamlaman için
                bir doğrulama kodu oluşturduk. Lütfen kodu kullanarak işlemi
                tamamla.
            </>
        ),
        title: 'Yeni Şifreni Oluştur',
    },
})

export default function ForgotPassword(props: Props): ReactElement {
    return (
        <Notice
            icon={{
                path: '6e38e52d-bb18-4a4b-ac28-5a68d866b0dc/160x160.png',
                width: 30,
            }}
            lang={props.lang}
            otpCode={props.otp_code}
            {...copy(props)[props.lang]}
        />
    )
}

ForgotPassword.PreviewProps = {
    lang: 'tr',
    name: 'Ayşe',
    otp_code: '123456',
} satisfies Props
