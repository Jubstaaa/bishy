import type { ReactElement, ReactNode } from 'react'

import { Img, Section, Text } from '@react-email/components'

import type { Lang } from '../schema'

import { color, imageUrl, type SocialLink } from '../brand'
import { Layout } from './layout'

const ceoSocials: SocialLink[] = [
    {
        href: 'https://www.linkedin.com/in/osman-sadik-dogan',
        icon: '9f095684-df21-41f8-8bc7-5b7cd10b9aa3/128x128.png',
        name: 'Linkedin',
    },
    {
        href: 'https://x.com/osmansadikdogan',
        icon: 'f4a5bcfa-623a-44c6-b568-9fe29e03fdf9/125x125.png',
        name: 'X',
    },
    {
        href: 'https://www.instagram.com/osmansadikdogan/',
        icon: '75d0a6d4-f769-4f39-895d-e0bb0e067d27/128x128.png',
        name: 'Instagram',
    },
]

export interface CeoMessageProps {
    body: ReactNode
    greeting: ReactNode
    lang?: Lang
}

export function CeoMessage({
    body,
    greeting,
    lang,
}: CeoMessageProps): ReactElement {
    return (
        <Layout lang={lang} socials={ceoSocials}>
            <Section
                style={{ marginTop: 32, padding: '0 24px', textAlign: 'left' }}>
                <Img
                    alt="Osman Sadık Doğan"
                    height={120}
                    src={imageUrl(
                        '5ac8bc49-01ac-4996-ae67-0c0411bf578e/480x480.png'
                    )}
                    style={{
                        border: `4px solid ${color.brand}`,
                        borderRadius: '50%',
                        margin: '0 auto 16px',
                    }}
                    width={120}
                />
                <Text style={{ fontSize: 18 }}>{greeting}</Text>
                <Text style={{ lineHeight: 1.6 }}>{body}</Text>
            </Section>
        </Layout>
    )
}
