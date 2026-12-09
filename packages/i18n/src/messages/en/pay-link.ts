import type { payLink as source } from '../tr/pay-link'
import type { Translated } from '../types'

export const payLink = {
    communication: {
        description:
            'At Bishy, support starts the moment you need it. Stay in touch with our customer service at any time and carry on with your transactions safely.',
        subTitle:
            'Because there is a great <span>bishy</span> here to grow your business.',
        title: 'Uninterrupted Support, <span>Quick Answers</span>',
    },
    cost: {
        button: 'Apply Now',
        description:
            'Making collections easy is in your hands. Send your customer a single link and get paid quickly and safely.',
        title: 'Your <span>Payment Link</span> Is Ready with bishy',
    },
    hero: {
        button: 'Apply Now',
        description:
            'No need to share an IBAN or account details to get paid. Create a payment link with Bishy in an instant and give your customers a secure way to pay.',
        title: 'An Easy and Secure <span>Payment Experience</span>',
    },
    reasons: {
        items: {
            fast: {
                description:
                    'Get paid instantly and speed up your collections.',
                title: 'Fast and Easy',
            },
            flexible: {
                description:
                    'Get paid through your website, social media or messaging apps.',
                title: 'Flexible',
            },
            price: {
                description: 'Low-cost transactions with transparent pricing.',
                title: 'Lower Commission',
            },
            safe: {
                description:
                    'Transactions protected by a strong infrastructure and advanced security standards.',
                title: 'Secure',
            },
        },
        title: 'Why Pay by Link with <span>bishy</span>?',
    },
    safePayment: {
        description:
            'Give your customers a quick, practical way to pay with a single link.',
        title: 'Take Your Payments <span>Digital</span> with bishy',
    },
    steps: {
        heading: 'How does paying by link work?',
        items: {
            collect: {
                description:
                    'Your customer clicks the link and completes the payment securely.',
                title: 'Get Paid',
            },
            create: {
                description:
                    'Enter the amount you want to collect in the Bishy panel and create a link instantly.',
                title: 'Create a Payment Link',
            },
            share: {
                description:
                    'Send the link to your customer by WhatsApp, SMS, email or social media.',
                title: 'Share It with Your Customer',
            },
        },
    },
} as const satisfies Translated<typeof source>
