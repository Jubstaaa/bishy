import type { ReactElement, ReactNode } from 'react'

import {
    Button,
    Column,
    Img,
    Row,
    Section,
    Text,
} from '@react-email/components'

import type { Copy, Lang } from '../schema'

import { color, imageUrl } from '../brand'
import { Layout } from './layout'

export interface NoticeButton {
    href: string
    text: ReactNode
}

export type NoticeCopy = Copy<
    Pick<NoticeProps, 'button' | 'description' | 'subTitle' | 'title'>
>

export interface NoticeIcon {
    path: string
    width: number
}

export interface NoticeProps {
    button?: NoticeButton
    description?: ReactNode
    icon: NoticeIcon
    lang: Lang
    otpCode?: string
    subTitle?: ReactNode
    title?: ReactNode
}

export function Notice({
    button,
    description,
    icon,
    lang,
    otpCode,
    subTitle,
    title,
}: NoticeProps): ReactElement {
    return (
        <Layout lang={lang}>
            <Section
                style={{ marginTop: 32, padding: '0 24px', textAlign: 'left' }}>
                <Row>
                    <Column>
                        <Text
                            style={{
                                fontSize: 24,
                                fontWeight: 600,
                                margin: '16px 0 0',
                            }}>
                            {title ? (
                                <span style={{ marginRight: 8 }}>{title}</span>
                            ) : null}
                            <Img
                                alt=""
                                src={imageUrl(icon.path)}
                                style={{
                                    display: 'inline-block',
                                    verticalAlign: 'bottom',
                                }}
                                width={icon.width}
                            />
                        </Text>
                        {otpCode ? (
                            <Text
                                style={{
                                    fontSize: 24,
                                    fontWeight: 600,
                                    margin: 0,
                                }}>
                                {otpCode}
                            </Text>
                        ) : null}
                    </Column>
                </Row>
                {subTitle ? (
                    <Text style={{ fontSize: 14 }}>{subTitle}</Text>
                ) : null}
                {button ? (
                    <Section style={{ textAlign: 'center' }}>
                        <Button
                            href={button.href}
                            style={{
                                backgroundColor: color.brand,
                                borderRadius: 4,
                                color: color.onDark,
                                fontSize: 13,
                                fontWeight: 600,
                                padding: '6px 20px',
                            }}>
                            {button.text}
                        </Button>
                    </Section>
                ) : null}
                {description ? (
                    <Text style={{ fontSize: 16 }}>{description}</Text>
                ) : null}
            </Section>
        </Layout>
    )
}
