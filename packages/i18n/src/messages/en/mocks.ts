import type { mocks as source } from '../tr/mocks'
import type { Translated } from '../types'

export const mocks = {
    checkout: {
        amount: '₺1,249.90',
        approved: 'Payment approved',
        card: '•••• •••• •••• 4821',
        cardLabel: 'Card number',
        installments: 'Instalments',
        options: {
            single: 'Single payment',
            six: '6 instalments',
            three: '3 instalments',
        },
        pay: 'Pay',
        secure: 'Protected by 3D Secure',
        store: 'Flower Workshop',
        total: 'Amount due',
    },
    link: {
        amount: '₺480.00',
        bubble: 'Here is the payment link for your order 👇',
        create: 'Link created',
        description: 'Birthday bouquet',
        paid: 'Paid',
        pay: 'Complete payment',
        url: 'bishy.link/p/7KQ2',
    },
    settlement: {
        commission: 'Commission',
        commissionValue: '−₺18.70',
        net: 'Paid into your account',
        netValue: '₺1,231.20',
        sale: 'Sale amount',
        saleValue: '₺1,249.90',
        title: 'End-of-day summary',
        when: 'Tomorrow 09:00',
    },
    support: {
        agent: 'Bishy Support',
        answer: 'Hi! Your takings will reach your account today at 17:00. Can I help with anything else?',
        online: 'Online',
        question: "When will yesterday's sales reach my account?",
        thanks: 'Great, thanks 🙌',
    },
} as const satisfies Translated<typeof source>
