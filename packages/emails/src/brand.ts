export const color = {
    background: '#FFFFFF',
    border: '#6C6C6C',
    brand: '#008CFF',
    brandText: '#088CFF',
    dark: '#000000',
    footerBackground: '#F4F4F4',
    footerText: '#696969',
    onDark: '#FFFFFF',
    text: '#000000',
} as const

export const fontFamily = "'Maven Pro', Arial, Helvetica, sans-serif"

export const fontImport =
    'https://fonts.googleapis.com/css2?family=Maven+Pro:wght@400..900&display=swap'

export const maxWidth = 538

const imageHost =
    'https://cdn.mcauto-images-production.sendgrid.net/5dd41f1103cc3310'

export const imageUrl = (path: string): string => `${imageHost}/${path}`

export const logo = {
    path: 'f052985e-7a77-457f-9674-8dae186dde40/1216x486.png',
    width: 144,
}

export const darkLogo = {
    path: 'dca36976-fce3-48b3-94fc-0a49549a8686/413x171.png',
    width: 144,
}

export interface SocialLink {
    href: string
    icon: string
    name: string
}

export const companySocials: SocialLink[] = [
    {
        href: 'https://www.instagram.com/bishypayment/',
        icon: 'af07977b-d598-4b09-ab3b-db308a6c2732/513x512.png',
        name: 'Instagram',
    },
    {
        href: 'https://www.linkedin.com/company/bishy-payment',
        icon: '9b55e08c-993b-4994-9bfc-9475eb334bc2/513x512.png',
        name: 'Linkedin',
    },
    {
        href: 'https://www.youtube.com/@BishyPayment',
        icon: '8dd90bb5-9f93-4b6d-ab13-1270ed1f870e/513x512.png',
        name: 'Youtube',
    },
    {
        href: 'https://x.com/bishypayment',
        icon: '9ef45023-e440-407f-9980-9e6c4d3d5269/513x512.png',
        name: 'X',
    },
]

export const appUrl = 'https://app.bishy.com.tr'
