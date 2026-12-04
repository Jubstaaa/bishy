import type { ReactElement } from 'react'

import { z } from 'zod'

import { Notice, type NoticeCopy } from '../components/notice'
import { baseSchema } from '../schema'

export const schema = baseSchema.extend({
    end_date: z.string(),
    start_date: z.string(),
})

type Props = z.infer<typeof schema>

const copy = ({ end_date, start_date }: Props): NoticeCopy => ({
    en: {
        subTitle: (
            <>
                Dear User,
                <br />
                <br />
                To provide you with a better service, scheduled maintenance work
                will be carried out on our systems between{' '}
                <b>
                    {start_date} - {end_date}
                </b>
                .<br />
                <br />
                We would like to inform you that there may be short-term
                interruptions during this process. After the maintenance, our
                systems will continue to provide uninterrupted service to offer
                you a seamless experience.
                <br />
                Thank you for your understanding.
            </>
        ),
        title: 'Scheduled Maintenance Work',
    },
    tr: {
        subTitle: (
            <>
                {' '}
                Sevgili Kullanıcımız,
                <br />
                <br />
                Daha iyi bir hizmet sunabilmek için sistemlerimizde{' '}
                <b>
                    {start_date} - {end_date}
                </b>{' '}
                tarihleri arasında planlı bakım çalışması yapılacaktır.
                <br />
                <br />
                Bu süreçte kısa süreli kesintiler yaşanabileceğini belirtmek
                isteriz. Çalışmanın ardından sistemlerimiz, sorunsuz bir deneyim
                sunmak üzere kesintisiz olarak hizmet vermeye devam edecektir.{' '}
                <br />
                Gösterdiğin anlayış için teşekkür ederiz.
            </>
        ),
        title: 'Planlı Bakım Çalışması',
    },
})

export default function Maintenance(props: Props): ReactElement {
    return (
        <Notice
            icon={{
                path: '1da521d4-eab1-4e9a-8585-250b7f036f44/360x271.png',
                width: 140,
            }}
            lang={props.lang}
            {...copy(props)[props.lang]}
        />
    )
}

Maintenance.PreviewProps = {
    end_date: '12.03.2026 04:00',
    lang: 'tr',
    start_date: '12.03.2026 02:00',
} satisfies Props
