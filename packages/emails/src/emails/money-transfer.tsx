import type { ReactElement } from 'react'

import { z } from 'zod'

import { Notice, type NoticeCopy } from '../components/notice'
import { baseSchema } from '../schema'

export const schema = baseSchema.extend({
    name: z.string(),
    receiver_name: z.string(),
    transaction_amount: z.string(),
    transaction_date: z.string(),
    transaction_number: z.string(),
})

type Props = z.infer<typeof schema>

const copy = ({
    name,
    receiver_name,
    transaction_amount,
    transaction_date,
    transaction_number,
}: Props): NoticeCopy => ({
    en: {
        description: (
            <>
                Recipient: <b>{receiver_name}</b>
                <br />
                Transfer Date: <b>{transaction_date}</b>
                <br />
                Transfer Amount: <b>{transaction_amount}</b>
                <br />
                Reference Number: <b>{transaction_number}</b>
            </>
        ),
        subTitle: (
            <>
                Dear {name},<br />
                <br />
                We would like to inform you about the money transfer made from
                your account. You can find the transaction details below.
            </>
        ),
        title: 'Money Sent From Your Account',
    },
    tr: {
        description: (
            <>
                Alıcı: <b>{receiver_name}</b>
                <br />
                Transfer Tarihi: <b>{transaction_date}</b>
                <br />
                Transfer Tutarı: <b>{transaction_amount}</b>
                <br />
                Referans Numarası: <b>{transaction_number}</b>
            </>
        ),
        subTitle: (
            <>
                Sevgili {name},<br />
                <br />
                Hesabından yapılan para transferi hakkında seni bilgilendirmek
                istiyoruz. İşlem detaylarını aşağıda bulabilirsin.
            </>
        ),
        title: 'Hesabından Para Gönderildi',
    },
})

export default function MoneyTransfer(props: Props): ReactElement {
    return (
        <Notice
            icon={{
                path: '046bdb7b-2f66-4fee-9f05-533e8ea221e7/160x160.png',
                width: 30,
            }}
            lang={props.lang}
            {...copy(props)[props.lang]}
        />
    )
}

MoneyTransfer.PreviewProps = {
    lang: 'tr',
    name: 'Ayşe',
    receiver_name: 'Zeynep Kaya',
    transaction_amount: '₺1.250,00',
    transaction_date: '12.03.2026 14:30',
    transaction_number: 'TRX-0001',
} satisfies Props
