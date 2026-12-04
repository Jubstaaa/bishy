import type { ReactElement } from 'react'

import { z } from 'zod'

import { Notice, type NoticeCopy } from '../components/notice'
import { baseSchema } from '../schema'

export const schema = baseSchema.extend({
    email: z.string(),
    full_name: z.string(),
    message: z.string(),
    phone: z.string(),
    subject: z.string(),
})

type Props = z.infer<typeof schema>

const copy = ({
    email,
    full_name,
    message,
    phone,
    subject,
}: Props): NoticeCopy => ({
    en: {
        description: (
            <>
                Full Name: <br /> {full_name} <br /> <br />
                Email: <br />
                {email}
                <br />
                <br />
                Phone Number: <br />
                {phone}
                <br />
                <br />
                Subject: <br />
                {subject}
                <br />
                <br />
                Message:
                <br /> <br />
                {message}
                <br />
            </>
        ),
        title: 'New Contact Request',
    },
    tr: {
        description: (
            <>
                Ad Soyad: <br /> {full_name} <br /> <br />
                E-Posta: <br />
                {email}
                <br />
                <br />
                Telefon Numarası: <br />
                {phone}
                <br />
                <br />
                Konu: <br />
                {subject}
                <br />
                <br />
                Mesaj:
                <br /> <br />
                {message}
                <br />
            </>
        ),
        title: 'Yeni İletişim Talebi',
    },
})

export default function Contact(props: Props): ReactElement {
    return (
        <Notice
            icon={{
                path: '01203b27-a05d-4e1b-92f9-ca7ea7cbb491/160x160.png',
                width: 30,
            }}
            lang={props.lang}
            {...copy(props)[props.lang]}
        />
    )
}

Contact.PreviewProps = {
    email: 'ayse@example.com',
    full_name: 'Ayşe Demir',
    lang: 'tr',
    message: 'Merhaba, bilgi almak istiyorum.',
    phone: '+90 555 000 00 00',
    subject: 'Kart başvurusu',
} satisfies Props
