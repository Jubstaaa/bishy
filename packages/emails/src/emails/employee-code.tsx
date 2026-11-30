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
                <br />A verification code has been created for you following
                your request to log in to the employee panel. You can complete
                your process by using the code.
            </>
        ),
        title: 'Panel Login Code',
    },
    tr: {
        subTitle: (
            <>
                Sevgili {name},<br />
                <br />
                Çalışan paneline giriş talebin üzerine doğrulama kodun
                oluşturuldu. Kodu kullanarak işlemini tamamlayabilirsin.
            </>
        ),
        title: 'Panel Giriş Kodu',
    },
})

export default function EmployeeCode(props: Props): ReactElement {
    return (
        <Notice
            icon={{
                path: '9ce77e66-c5b2-41c7-affd-4802f43d84de/160x160.png',
                width: 30,
            }}
            lang={props.lang}
            otpCode={props.otp_code}
            {...copy(props)[props.lang]}
        />
    )
}

EmployeeCode.PreviewProps = {
    lang: 'tr',
    name: 'Ayşe',
    otp_code: '123456',
} satisfies Props
