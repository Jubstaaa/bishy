import type { customerRewards as source } from '../tr/customer-rewards'
import type { Translated } from '../types'

export const customerRewards = {
    cashback: {
        description: 'Campaigns currently running.',
        detail: {
            back: 'Back to campaigns',
            maxDiscount: 'Maximum discount',
            maxUsage: 'Maximum uses',
            notFound: 'Campaign not found.',
            period: 'Campaign validity',
            terms: 'Terms of use',
        },
        empty: {
            hint: 'New campaigns will appear here when they’re published.',
            title: 'No active campaigns',
        },
        maxDiscount: 'Up to {amount}',
        ongoing: 'No end date',
        terms: 'Campaign terms',
        title: 'Campaigns',
        until: 'Until {date}',
    },
    market: {
        back: 'Back to Market',
        buy: 'Get reward',
        confirm: {
            description: '{amount} points will be used from your account',
            title: 'Are you sure you want to get this reward?',
        },
        description:
            'Pick any reward you like in Bishy Market and get it right away with the points you’ve earned. Keep collecting points so you never miss a reward.',
        empty: {
            hint: 'New rewards will appear here when they’re added.',
            title: 'No rewards right now',
        },
        history: {
            empty: {
                hint: 'Rewards you get will be listed here.',
                title: 'You haven’t got any rewards yet',
            },
            link: 'Reward history',
            title: 'Reward history',
        },
        menuDescription: 'Get rewards with your points.',
        notEnoughPoints: 'You don’t have enough points for this reward.',
        notFound: 'Reward not found.',
        points: 'Total points {points}',
        progress: '{points} / {price}',
        success: {
            home: 'Go to home',
            market: 'Go to Market',
            title: 'Reward successfully redeemed.',
        },
        title: 'Bishy Market',
    },
    rewardsTour: {
        accounts: {
            description: 'Switch between your accounts here.',
            title: 'Accounts',
        },
        stories: {
            description:
                'View stories about current campaigns and announcements here.',
            title: 'Stories',
        },
        wheel: {
            description:
                'See how long until you can spin Bishy Wheel and go to the Bishy Wheel page from here.',
            title: 'Bishy Wheel',
        },
    },
    stories: {
        next: 'Next story',
        openCategory: 'Open {title} stories',
        previous: 'Previous story',
        progress: 'Story {current} / {total}',
        title: 'Stories',
        wheelButton: 'Go to Bishy Wheel',
    },
    wheel: {
        agreements: {
            accept: 'Accept',
            description:
                'To use Bishy Wheel, you need to accept the Bishy Wheel and Bishy Market agreements.',
            market: 'I have read and accept the Bishy Market terms of use.',
            title: 'Bishy Wheel',
            wheel: 'I have read and accept the Bishy Wheel general rules and terms.',
        },
        countdown: 'Next spin: {time}',
        description:
            'You can spin the wheel once every 72 hours. Tap here for campaign terms and details.',
        earned: 'You earned {point} points',
        history: {
            empty: {
                hint: 'Your results will be listed here after you spin.',
                title: 'You haven’t spun yet',
            },
            title: 'Bishy Wheel history',
        },
        menuDescription: 'Spin the wheel, earn points.',
        spin: 'Tap to spin',
        spinning: 'The wheel is spinning',
        title: 'Bishy Wheel',
        totalPoint: 'Total points {points}',
        types: {
            pass: 'Pass',
            reward: 'Reward',
            tryAgain: 'Try again',
        },
    },
} as const satisfies Translated<typeof source>
