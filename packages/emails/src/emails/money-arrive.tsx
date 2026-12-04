import type { ReactElement } from 'react'

import { z } from 'zod'

import { Notice, type NoticeCopy } from '../components/notice'
import { baseSchema } from '../schema'

export const schema = baseSchema.extend({
    name: z.string(),
    sender_name: z.string(),
    transaction_amount: z.string(),
    transaction_date: z.string(),
    transaction_number: z.string(),
})

type Props = z.infer<typeof schema>

const copy = ({
    name,
    sender_name,
    transaction_amount,
    transaction_date,
    transaction_number,
}: Props): NoticeCopy => ({
    en: {
        description: (
            <>
                Sender: <b>{sender_name}</b>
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
                <br />A new money transfer has been made to your account. You
                can find the transaction details below.
            </>
        ),
        title: 'Your Money is in Your Account',
    },
    tr: {
        description: (
            <>
                Gönderen: <b>{sender_name}</b>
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
                Hesabına yeni bir para transferi gerçekleştirilmiştir. İşlem
                detaylarını aşağıda bulabilirsin.
            </>
        ),
        title: 'Paran Hesabında',
    },
})

export default function MoneyArrive(props: Props): ReactElement {
    return (
        <Notice
            icon={{
                path: '593555e2-4d56-45c6-8f63-a557c110b344/160x160.png',
                width: 30,
            }}
            lang={props.lang}
            {...copy(props)[props.lang]}
        />
    )
}

MoneyArrive.PreviewProps = {
    lang: 'tr',
    name: 'Ayşe',
    sender_name: 'Mehmet Yılmaz',
    transaction_amount: '₺1.250,00',
    transaction_date: '12.03.2026 14:30',
    transaction_number: 'TRX-0001',
} satisfies Props
