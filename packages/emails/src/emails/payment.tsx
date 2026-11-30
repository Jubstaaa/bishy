import type { ReactElement } from 'react'

import { z } from 'zod'

import { Notice, type NoticeCopy } from '../components/Notice'
import { baseSchema } from '../schema'

export const schema = baseSchema.extend({
    name: z.string(),
    transaction_amount: z.string(),
    transaction_date: z.string(),
    transaction_number: z.string(),
})

type Props = z.infer<typeof schema>

const copy = ({
    name,
    transaction_amount,
    transaction_date,
    transaction_number,
}: Props): NoticeCopy => ({
    en: {
        description: (
            <>
                Payment Amount: <b>{transaction_amount}</b>
                <br />
                Payment Date: <b>{transaction_date}</b>
                <br />
                Transaction Reference Number: <b>{transaction_number}</b>
            </>
        ),
        subTitle: (
            <>
                Hello {name},<br />
                We are pleased to inform you that the payment made from your
                account on {transaction_date} has been successfully processed.
                You can find the transaction details below.
            </>
        ),
        title: 'Payment Successful',
    },
    tr: {
        description: (
            <>
                Harcama Tutarı: <b>{transaction_amount}</b>
                <br />
                Harcama Tarihi: <b>{transaction_date}</b>
                <br />
                İşlem Referans Numarası: <b>{transaction_number}</b>
            </>
        ),
        subTitle: (
            <>
                Merhaba {name},<br />
                Memnuniyetle bildiririz ki {transaction_date} tarihinde,
                hesabından yapılan harcama işlemi başarıyla
                gerçekleştirilmiştir. Aşağıda işlem detaylarını bulabilirsin.
            </>
        ),
        title: 'Harcama Gerçekleşti',
    },
})

export default function Payment(props: Props): ReactElement {
    return (
        <Notice
            icon={{
                path: 'faab4711-97c5-4889-b517-42305f3f4e13/160x160.png',
                width: 30,
            }}
            lang={props.lang}
            {...copy(props)[props.lang]}
        />
    )
}

Payment.PreviewProps = {
    lang: 'tr',
    name: 'Ayşe',
    transaction_amount: '₺1.250,00',
    transaction_date: '12.03.2026 14:30',
    transaction_number: 'TRX-0001',
} satisfies Props
