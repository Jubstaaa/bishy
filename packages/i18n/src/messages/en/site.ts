import type { tr } from '../tr'
import type { Translated } from '../types'

type Source = typeof tr

export const card = {
    description: 'Coming Soon',
    empty: "We can't show the card types right now. Please try again later.",
    title: 'Your Bishy Card\nfor spending\non the good days',
    types: 'Card Types',
} as const satisfies Translated<Source['card']>

export const consent = {
    accept: 'Accept',
    decline: 'Decline',
    description: 'Do you allow advertising cookies?',
    policy: 'Cookie Policy (in Turkish)',
    title: 'Cookie preferences',
} as const satisfies Translated<Source['consent']>

export const contact = {
    address:
        'METU Northern Cyprus Campus, 99738 Kalkanlı, Güzelyurt, TRNC / Mersin 10, Türkiye',
    addressLabel: 'Address',
    email: 'Email',
    emailAddress: 'info@bishy.com.tr',
    fullName: 'Full Name',
    message: 'Message',
    phone: 'Phone',
    phoneNumber: '444 2 749',
    reach: 'Get in Touch',
    rejected:
        'Your message was not accepted. Please check your details and try again.',
    sent: 'We have received your message. Thank you.',
    subject: 'Subject',
    submit: 'Send',
    title: 'Contact Form',
    tooMany: 'Too many attempts. Please wait a moment.',
    unavailable:
        "We can't send your message right now. Please try again later.",
} as const satisfies Translated<Source['contact']>

export const faq = {
    empty: "We can't show the frequently asked questions right now. Please try again later.",
    title: 'Got a question for bishy?',
} as const satisfies Translated<Source['faq']>

export const fees = {
    daily: 'Daily Limit',
    empty: "We can't show fees and limits right now. Please try again later.",
    free: 'Free',
    limits: 'Account Limits',
    monthly: 'Monthly Limit',
    process: 'Transaction Fees',
    title: 'Fees and Limits',
    unlimited: 'Unlimited',
} as const satisfies Translated<Source['fees']>

export const footer = {
    complaint: 'Complaints and Satisfaction Policy',
    cookie: 'Cookie Policy',
    copyright: '© 2025 Bishy. All rights reserved.',
    etbis: 'Bishy ETBİS Registration',
    getItFree: 'Get It Free',
    kvkk: 'KVKK',
    legal: 'Legal',
    mastercard: 'Mastercard',
    modelCredit: '3D phone model: MajdyModels (CC BY 4.0)',
    privacy: 'Privacy Notice',
    products: 'Bishy',
    security: 'Information Security',
    usage: 'Terms of Use',
} as const satisfies Translated<Source['footer']>

export const hakem = {
    brochure: 'Annex 3 - Arbitration board brochure (in Turkish)',
    info: 'Annex 1 - Information notice (in Turkish)',
    listLabel: 'Arbitration board documents',
    regulation:
        'Annex 2 - Individual customer arbitration board regulation (in Turkish)',
    title: 'TÖDEB Arbitration Board',
} as const satisfies Translated<Source['hakem']>

export const meta = {
    cardDescription:
        'Enjoy spending on the good days with the Bishy Card; explore the virtual and physical card types.',
    cashbackDescription:
        'Get the Bishy Digital Wallet app and earn cashback as you spend. No minimum spend: the more you spend, the more you earn.',
    contactDescription: "We're here to answer your questions",
    description:
        'Send money for free any time, anywhere, enjoy fee-free spending with the Bishy Card, shop online and around the world, and get instant cashback.',
    faqDescription: 'Find answers to frequently asked questions about Bishy.',
    feesDescription:
        'See the fees for transactions in your Bishy account and your account limits.',
    hakemDescription:
        'Information notice, regulation and brochure for applying to the TÖDEB Arbitration Board.',
    payLinkDescription:
        'No need to share an IBAN or account details to get paid. Create a payment link with Bishy in an instant and give your customers a secure way to pay.',
    title: 'Bishy',
    vposDescription:
        'Get paid fast and securely with Bishy virtual POS solutions, flexible instalment options and easy integration.',
} as const satisfies Translated<Source['meta']>

export const nav = {
    about: 'About Us',
    blog: 'Blog',
    card: 'Bishy Card',
    cashback: 'Cashback',
    closeMenu: 'Close menu',
    contact: 'Contact',
    corporate: 'Business',
    faq: 'FAQ',
    fees: 'Fees and Limits',
    hakem: 'TÖDEB Arbitration Board',
    home: 'Home',
    individual: 'Personal',
    label: 'Main navigation',
    menu: 'Menu',
    payLink: 'Pay by Link',
    posApply: 'Apply for POS',
    press: 'Press',
    projects: 'Social Responsibility Projects',
    skip: 'Skip to main content',
    theme: 'Switch between light and dark theme',
    vpos: 'Virtual POS',
} as const satisfies Translated<Source['nav']>

export const notFound = {
    back: 'Go to the Home Page',
    description:
        "We couldn't find the page you were looking for. Head back to the home page to start again.",
    title: 'Page Not Found!',
} as const satisfies Translated<Source['notFound']>
