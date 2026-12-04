import type { ReactElement, ReactNode } from 'react'

import { Img, Section, Text } from '@react-email/components'

import { imageUrl } from '../brand'
import { Layout, type LayoutProps } from './layout'

export interface AnnouncementImage {
    path: string
    position?: 'bottom' | 'middle' | 'top'
    width: number
}

export interface AnnouncementProps {
    body: ReactNode
    bodySize?: number
    image?: AnnouncementImage
    theme?: LayoutProps['theme']
    title?: ReactNode
    titleSize?: number
}

export function Announcement({
    body,
    bodySize = 15,
    image,
    theme,
    title,
    titleSize = 24,
}: AnnouncementProps): ReactElement {
    const position = image?.position ?? 'bottom'
    const picture = image ? (
        <Img
            alt=""
            src={imageUrl(image.path)}
            style={{ display: 'inline-block', margin: '24px auto' }}
            width={image.width}
        />
    ) : null
    return (
        <Layout theme={theme}>
            <Section
                style={{
                    marginTop: 32,
                    padding: '0 24px',
                    textAlign: 'center',
                }}>
                {position === 'top' ? picture : null}
                {title ? (
                    <Text
                        style={{
                            fontSize: titleSize,
                            fontWeight: 600,
                            lineHeight: 1.3,
                        }}>
                        {title}
                    </Text>
                ) : null}
                {position === 'middle' ? picture : null}
                <Text style={{ fontSize: bodySize, lineHeight: 1.6 }}>
                    {body}
                </Text>
                {position === 'bottom' ? picture : null}
            </Section>
        </Layout>
    )
}
