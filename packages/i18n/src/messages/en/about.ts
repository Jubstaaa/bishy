import type { about as source } from '../tr/about'
import type { Translated } from '../types'

export const about = {
    goals: {
        items: {
            expansion: {
                description:
                    'Reach new users in global markets and grow our international business.',
                title: 'International Expansion',
            },
            experience: {
                description:
                    'Keep improving the user experience from customer feedback and grow customer loyalty.',
                title: 'Customer Experience',
            },
            partnerships: {
                description:
                    'Widen our range of services through strategic partnerships with other fintech companies, financial institutions, SMEs and retail chains.',
                title: 'Strategic Partnerships',
            },
            sector: {
                description:
                    'Become the leader of our target market within 24 months.',
                title: 'Market Position',
            },
            security: {
                description:
                    'Meet the highest security standards in payments and build the technology every need calls for.',
                title: 'Security and Compliance',
            },
            technology: {
                description:
                    'Improve payment systems by bringing in new technologies such as artificial intelligence and machine learning.',
                title: 'New Technology and Innovation',
            },
        },
        title: 'Our Goals',
    },
    history: {
        text: 'Bishy is a financial technology company founded in 2021. It was set up to build financial technology and strategic business partnerships that increase people’s purchasing power.',
        title: 'Our Story',
    },
    mission: {
        text: 'Make financial transactions easier by offering our users secure, fast and accessible payment solutions. Raise customer satisfaction with innovative technology and add value for individuals and businesses of every kind.',
        title: 'Our Mission',
    },
    title: 'About Us',
    values: {
        items: {
            innovation: {
                description:
                    'Build more innovative financial solutions by bringing ever-evolving technology into payments.',
                title: 'Innovation',
            },
            reliability: {
                description:
                    'Give our stakeholders reliable payments in every transaction.',
                title: 'Reliability',
            },
            security: {
                description:
                    'Take the highest level of security measures in every transaction and follow data protection standards.',
                title: 'Security',
            },
            userFocus: {
                description:
                    'Understand what our users need and give them the best service.',
                title: 'User Focus',
            },
        },
        title: 'Our Values',
    },
    vision: {
        text: 'Connect individuals and businesses financially by offering secure, fast and innovative payment solutions on a global scale. Lead the digital transformation with the customer experience first and make every kind of financial transaction easier.',
        title: 'Our Vision',
    },
} as const satisfies Translated<typeof source>
