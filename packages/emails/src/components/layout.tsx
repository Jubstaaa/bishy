import type { ReactElement, ReactNode } from 'react'

import {
    Body,
    Column,
    Container,
    Head,
    Html,
    Img,
    Link,
    Preview,
    Row,
    Section,
} from '@react-email/components'

import type { Lang } from '../schema'

import {
    color,
    companySocials,
    darkLogo,
    fontFamily,
    fontImport,
    imageUrl,
    logo,
    maxWidth,
    type SocialLink,
} from '../brand'
import { Footer } from './footer'

export interface LayoutProps {
    children: ReactNode
    lang?: Lang
    preview?: string
    socials?: SocialLink[]
    theme?: 'dark' | 'light'
}

export function Layout({
    children,
    lang = 'tr',
    preview,
    socials = companySocials,
    theme = 'light',
}: LayoutProps): ReactElement {
    const dark = theme === 'dark'
    const brandLogo = dark ? darkLogo : logo
    return (
        <Html lang={lang}>
            <Head>
                <title>Bishy</title>
                <style>{`@import url(${fontImport});`}</style>
            </Head>
            {preview ? <Preview>{preview}</Preview> : null}
            <Body
                style={{
                    backgroundColor: dark ? color.dark : color.background,
                    color: dark ? color.onDark : color.text,
                    fontFamily,
                    margin: 0,
                }}>
                <Container
                    style={{
                        border: dark ? 'none' : `1px solid ${color.border}`,
                        borderRadius: 24,
                        maxWidth,
                        overflow: 'hidden',
                        textAlign: 'center',
                    }}>
                    <Section style={{ marginTop: 32 }}>
                        <Img
                            alt="Bishy"
                            src={imageUrl(brandLogo.path)}
                            style={{ margin: '0 auto' }}
                            width={brandLogo.width}
                        />
                    </Section>
                    {children}
                    <Section style={{ marginTop: 12 }}>
                        <Row style={{ margin: '12px auto 20px', width: 128 }}>
                            {socials.map(({ href, icon, name }) => (
                                <Column align="center" key={name}>
                                    <Link href={href}>
                                        <Img
                                            alt={name}
                                            height={19}
                                            src={imageUrl(icon)}
                                            width={19}
                                        />
                                    </Link>
                                </Column>
                            ))}
                        </Row>
                        <Footer lang={lang} />
                    </Section>
                </Container>
            </Body>
        </Html>
    )
}
