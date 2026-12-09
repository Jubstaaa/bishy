import type { home as source } from '../tr/home'
import type { Translated } from '../types'

export const home = {
    cashback: {
        discount: 'Cashback',
        list: {
            body: 'What you earn lands in your wallet, ready to spend however you like.',
            strong: 'Instant cashback.',
        },
        photo: {
            body: 'Pay with a QR code or your Bishy Card at partner stores. It takes seconds.',
            strong: 'Pay contactless at the till.',
        },
        receipt: {
            amount: '₺248.50',
            back: '+ ₺12.43 back',
            paid: 'Payment complete',
        },
        subtitle: 'Your cashback is in your wallet instantly.',
        title: 'Pay with Bishy.',
    },
    cta: {
        body: 'Open your account in a few minutes and start earning cashback on your first payment.',
        qr: 'Scan with your phone',
        qrAlt: 'QR code to download the Bishy app',
        title: 'Get Bishy, earn as you spend',
    },
    faq: {
        all: 'See all questions',
        contact: 'Write to our support team',
        more: "Can't find what you're looking for?",
        title: 'Frequently asked questions',
    },
    hero: {
        body: 'Cashback at partner brands, free money transfers any time and the Bishy Card in one app. Free on iOS and Android.',
        brands: 'Brands that give cashback with Bishy',
        cashbackLink: 'See the brands',
        phoneAlt:
            'The Bishy app home screen: balance, cashback and recent transactions',
        title: 'The digital wallet that',
        titleStrong: 'pays you back',
    },
    merchant: {
        body: 'Get paid online with a virtual POS, at the till with a physical POS, or by message with a payment link. All in one panel.',
        detail: 'Registered business or individual seller, it makes no difference: apply in a few steps.',
        link: 'Get paid by link',
        panel: {
            link: 'Payment link',
            linkAmount: '₺3,120',
            pos: 'Physical POS',
            posAmount: '₺8,940',
            today: "Today's takings",
            total: '₺24,580',
            vpos: 'Virtual POS',
            vposAmount: '₺12,520',
        },
        title: 'The shortest way for your business to get paid.',
        vpos: 'Explore the virtual POS',
    },
    story: {
        app: {
            body: 'Scan the QR code and get Bishy on iOS or Android. Open your account in minutes; your cashback is ready on your first payment.',
            eyebrow: 'Get started',
            title: 'Your wallet in your pocket, your rewards in your hand',
        },
        cashback: {
            body: 'Pay with Bishy at partner brands and the cashback moves to your wallet instantly. Spend it, save it or send it.',
            eyebrow: 'Cashback',
            title: 'Every purchase gives a little back',
        },
        layers: {
            biometric: 'Biometric sign-in',
            encryption: 'End-to-end encryption',
            fraud: '24/7 fraud monitoring',
            kvkk: 'KVKK-compliant data processing',
        },
        screen: {
            accounts: 'Accounts',
            accountTypes: {
                gold: 'Gold',
                lira: 'TRY',
                platinum: 'Platinum',
                silver: 'Silver',
            },
            actions: {
                pay: 'QR Pay',
                request: 'Request',
                send: 'Send',
                topUp: 'Top up',
            },
            balance: 'Total balance',
            cashbackEarned: 'Earned this month',
            cashbackTitle: 'Cashback',
            download: 'Get Bishy',
            greeting: 'Hello',
            recent: 'Recent transactions',
            secured: 'Identity verified',
            securedHint: 'Signed in with face recognition',
            sent: 'Sent',
            sentHint: '₺0 fee · 24/7',
            transactions: {
                coffee: 'Coffee',
                market: 'Groceries',
                transfer: 'Elif K.',
            },
        },
        scrollHint: 'Scroll',
        security: {
            body: 'Every layer inside your phone is protected: biometric sign-in, an encrypted connection and a fraud system that watches every transaction.',
            eyebrow: 'Security',
            title: 'The layers you never see protect you too',
        },
        transfer: {
            body: 'Bishy to Bishy or to any IBAN, free, day and night. The money arrives in seconds.',
            eyebrow: '24/7 transfers',
            title: 'Sending money is as easy as sending a message',
        },
    },
    wallet: {
        details: {
            bulk: {
                body: 'Pay several people in one go.',
                title: 'Bulk transfers.',
            },
            link: {
                body: 'Send your customer a link and get paid.',
                title: 'Payment links.',
            },
            security: {
                body: 'Every transaction is protected by strong security measures.',
                title: 'Secure transactions.',
            },
            support: {
                body: 'Our support team answers your questions 24/7.',
                title: '24/7 support.',
            },
        },
        items: {
            card: {
                alt: 'Bishy Card',
                body: 'Create your virtual card instantly and shop online safely.',
                title: 'Bishy Card.',
            },
            transfer: {
                amount: '₺750.00',
                body: 'Bishy to Bishy or to any IBAN, day and night.',
                recipient: 'Hatice A.',
                sent: 'Sent',
                title: '24/7 money transfers.',
            },
            wallet: {
                alt: 'Bishy points, gold, silver, platinum and Turkish lira accounts',
                body: 'Turkish lira, gold, silver, platinum and points accounts, together.',
                title: 'All your accounts in one place.',
            },
        },
        subtitle: 'All your money at your fingertips.',
        title: 'One app.',
    },
} as const satisfies Translated<typeof source>
