import type { ReactElement } from 'react'

import { z } from 'zod'

import { Notice, type NoticeCopy } from '../components/notice'
import { baseSchema } from '../schema'

export const schema = baseSchema.extend({
    method: z.enum(['atm', 'bank']),
    name: z.string(),
    transaction_amount: z.string(),
    transaction_date: z.string(),
    transaction_number: z.string(),
})

type Method = Props['method']

type Props = z.infer<typeof schema>

const copy = ({
    name,
    transaction_amount,
    transaction_date,
    transaction_number,
}: Props): Record<Method, NoticeCopy> => {
    const description = {
        en: (
            <>
                Transaction Date: <b>{transaction_date}</b>
                <br />
                Withdrawal Amount: <b>{transaction_amount}</b>
                <br />
                Reference Number: <b>{transaction_number}</b>
            </>
        ),
        tr: (
            <>
                İşlem Tarih: <b>{transaction_date}</b>
                <br />
                Çekilen Tutar: <b>{transaction_amount}</b>
                <br />
                Referans Numarası: <b>{transaction_number}</b>
            </>
        ),
    }
    return {
        atm: {
            en: {
                description: description.en,
                subTitle: (
                    <>
                        Dear {name},<br />
                        <br />
                        Your ATM withdrawal request has been processed. You can
                        find the transaction details below.
                    </>
                ),
                title: 'ATM Withdrawal Processed',
            },
            tr: {
                description: description.tr,
                subTitle: (
                    <>
                        Sevgili {name},<br />
                        <br />
                        ATM’den yaptığın para çekme işlemi gerçekleştirilmiştir.
                        İşlem detaylarını aşağıda bulabilirsin.
                    </>
                ),
                title: 'ATM’den Para Çekme İşlemin Gerçekleştirilmiştir',
            },
        },
        bank: {
            en: {
                description: description.en,
                subTitle: (
                    <>
                        Dear {name},<br />
                        <br />
                        Your withdrawal request from the app has been approved
                        and the transfer has been processed. You can find the
                        transaction details below.
                    </>
                ),
                title: 'Bank Account Withdrawal Processed',
            },
            tr: {
                description: description.tr,
                subTitle: (
                    <>
                        Sevgili {name},<br />
                        <br />
                        Uygulamadan yaptığın para çekme talebin onaylanmış ve
                        transfer işlemin gerçekleştirilmiştir. İşlem detaylarını
                        aşağıda bulabilirsin.
                    </>
                ),
                title: 'Banka Hesabına Para Çekme İşlemin Gerçekleştirilmiştir',
            },
        },
    }
}

export default function Withdraw(props: Props): ReactElement {
    return (
        <Notice
            icon={{
                path: '284872e5-e8f8-4929-ae54-73ce6b1d73ae/160x160.png',
                width: 30,
            }}
            lang={props.lang}
            {...copy(props)[props.method][props.lang]}
        />
    )
}

Withdraw.PreviewProps = {
    lang: 'tr',
    method: 'atm',
    name: 'Ayşe',
    transaction_amount: '₺1.250,00',
    transaction_date: '12.03.2026 14:30',
    transaction_number: 'TRX-0001',
} satisfies Props
