import type { vpos as source } from '../tr/vpos'
import type { Translated } from '../types'

export const vpos = {
    advantages: {
        description:
            'Get a secure, uninterrupted payment experience with the Bishy Virtual POS. Its PCI DSS certified infrastructure, advanced encryption and fraud protection carry out every transaction to the highest security standards, protecting your business from fraud while giving your customers a safe way to shop.',
        imageAlt: 'A shopkeeper showing a Bishy digital receipt on their phone',
        title: 'Virtual POS Advantages',
    },
    communication: {
        description:
            'One of the biggest merchant complaints about POS services is poor communication. The Bishy team aims to always be there for you with quick, effective answers to your questions.',
        subTitle:
            'Because there is a great <span>bishy</span> here to grow your business.',
        title: 'Uninterrupted Communication Keeps Your Business Running',
    },
    cost: {
        description:
            'Add value to your business with the competitive commission rates of the Bishy Virtual POS.',
        title: '<span>Lower Costs</span> with a Virtual POS',
    },
    form: {
        back: 'Back',
        continue: 'Continue',
        fields: {
            address: 'Address',
            averageSales: 'What is your average sales volume?',
            balanceTransferDay:
                'How many days after a sale should your balance reach your account?',
            companyIndustry: 'What is your industry?',
            companyName: 'Company Name',
            dailySalesVolume: 'What is your average daily sales volume?',
            email: 'Email',
            fullName: 'Full Name',
            isUsingVpos: 'Do you already use a virtual POS?',
            minMaxProductPrice:
                'What are the lowest and highest prices of the products you sell?',
            monthlySalesVolume: 'What is your average monthly sales volume?',
            phone: 'Phone Number',
            providerCompany: 'Provider',
            taxNumber: 'Tax Number',
            vposRate: 'What virtual POS commission rate do you expect?',
            website: 'Website',
        },
        industries: {
            b2b: 'B2B Software',
            b2c: 'B2C Software',
            consulting: 'Consulting/Contracting',
            education: 'Education',
            finance: 'Financial Services',
            health: 'Healthcare',
            hospitality: 'Hospitality',
            legal: 'Legal Services',
            marketing: 'Marketing Services',
            marketplace: 'Marketplace',
            other: 'Other',
            retail: 'E-commerce',
            travel: 'Travel',
        },
        invalid: 'Enter a valid value.',
        no: 'No',
        progress: 'Application steps',
        rejected:
            'Your application was not accepted. Please check your details and try again.',
        required: 'This field is required.',
        select: 'Select',
        sent: 'We have received your application and will be in touch soon.',
        steps: {
            company: {
                description: 'Please tell us about your company.',
                title: 'Company Information',
            },
            details: {
                description: 'Please tell us about your company.',
                title: 'Company Details',
            },
            vpos: {
                description: 'Please enter your virtual POS preferences.',
                title: 'Virtual POS Details',
            },
        },
        submit: 'Send Application',
        title: 'Virtual POS Application',
        tooMany: 'Too many attempts. Please wait a moment.',
        unavailable:
            "We can't send the application right now. Please try again later.",
        yes: 'Yes',
    },
    hero: {
        button: 'Apply Now',
        description:
            'Bishy’s virtual POS solutions give you fast, secure payments, flexible instalment options and easy integration. Accept payments from around the world and give your customers a smooth checkout with our easy-to-use interface.',
        title: 'Get Paid <span>Fast and Securely</span>',
    },
    safePayment: {
        description:
            'The Bishy Virtual POS protects your transactions with an advanced security infrastructure and gets you paid quickly.',
        title: 'Secure and Fast Payments',
    },
    steps: {
        heading: 'What can you do with the Bishy Virtual POS?',
        items: {
            nextDay: {
                description:
                    'Speed up your cash flow: the Bishy Virtual POS pays your takings into your account the next business day.',
                title: 'Next-Day Payouts',
            },
            options: {
                description:
                    'Collect easily by credit card, debit card and other payment methods.',
                title: 'Wide Range of Payment Methods',
            },
            rates: {
                description:
                    'Competitive pricing that keeps business costs down.',
                title: 'Low Commission Rates',
            },
            secure: {
                description:
                    'A payment infrastructure protected by top-level security protocols and encryption.',
                title: 'Fast and Secure Transactions',
            },
        },
    },
} as const satisfies Translated<typeof source>
