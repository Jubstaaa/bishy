import type { cashback as source } from '../tr/cashback'
import type { Translated } from '../types'

export const cashback = {
    campaigns: 'Cashback Campaigns',
    empty: "We can't show the campaigns right now. Please try again later.",
    faqs: {
        items: {
            benefit: {
                answer: '1. It saves you money: by joining cashback campaigns you get part of what you spend back. You cover your needs and protect your budget as you shop.\n2. It makes shopping more rewarding: use cashback at the stores and services you use most and turn your spending into earnings.\n3. It makes paying easier: cashback campaigns built into your digital wallet make both shopping and paying quick and rewarding.',
                question: 'What is cashback for?',
            },
            refund: {
                answer: 'Cashback earned on a product you return is cancelled once the return goes through.',
                question: 'What happens to my cashback if I return a product?',
            },
            time: {
                answer: 'The cashback you earn on your purchases is moved to your account instantly.',
                question: 'How long until cashback reaches my account?',
            },
            what: {
                answer: 'Cashback means part of what you spend is paid back to your card as a refund.',
                question: 'What is cashback?',
            },
        },
    },
    features: {
        items: {
            instant: {
                description:
                    'Pay with Bishy and earn cashback instantly. Your cashback is moved to your account straight away.',
                title: 'Instant Cashback',
            },
            noCap: {
                description:
                    'Bishy offers the best cashback campaigns. Many companies cap monthly use and the most cashback you can earn. Bishy has no cap: you earn on every purchase.',
                title: 'No Usage Cap',
            },
            noMinimum: {
                description:
                    'Bishy cashback campaigns have no minimum spend. Whatever you spend, you earn cashback on every purchase.',
                title: 'No Minimum Spend',
            },
        },
        title: 'Features',
    },
    hero: {
        description:
            'Get the Bishy Digital Wallet app and earn cashback as you spend. No minimum spend: the more you spend, the more you earn.',
        imageAlt: 'Cashback campaigns in the Bishy app',
        title: 'Cashback Campaigns <span>That Pay You Back</span>',
    },
    itemDescription:
        'Pay at <title></title> with Bishy and <discount></discount> of what you pay goes straight back to your account as cash',
    steps: {
        items: {
            card: {
                description:
                    'Create a Bishy Virtual Card in the digital wallet app',
                title: 'Create a Bishy Virtual Card',
            },
            download: {
                description:
                    'Download the Bishy Digital Wallet app and sign up',
                title: 'Get the Bishy Digital Wallet',
            },
            earn: {
                description: 'Bishy cashback lands in your account instantly',
                title: 'Earn cashback',
            },
            shop: {
                description: 'Use your Bishy Virtual Card to earn cashback',
                title: 'Shop with your Bishy Virtual Card',
            },
        },
        title: 'How do you earn cashback?',
    },
    terms: {
        items: {
            brands: 'Bishy cashback campaigns apply to all your purchases at partner brands.',
            cancel: 'Cancelled or returned purchases do not earn cashback.',
            end: 'Bishy may end the campaign at any time.',
            minimum: 'There is no minimum spend to join the campaign.',
            refund: 'If a purchase is cancelled or returned, the cashback earned on it is cancelled.',
            virtualCard:
                'The cashback campaign applies to purchases made with the Bishy Virtual Card.',
        },
        title: 'Terms of Use',
    },
} as const satisfies Translated<typeof source>
