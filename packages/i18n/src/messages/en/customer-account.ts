import type { customerAccount as source } from '../tr/customer-account'
import type { Translated } from '../types'

export const customerAccount = {
    account: {
        agreements: {
            description: 'Read the Bishy agreements and terms of use.',
            items: {
                kvkk: 'KVKK Privacy Notice',
                market: 'Bishy Market Terms of Use',
                points: 'Bishy Points and Earning Terms',
                privacy: 'Privacy Agreement',
                terms: 'Terms of Service and Use',
                wheel: 'Bishy Wheel General Rules and Terms',
            },
            menuDescription: 'Agreements and terms of use',
            opensInNewTab: '(opens in a new tab)',
            title: 'Agreements',
        },
        deleteAccount: {
            description:
                'You can request account deletion through the support center.',
            title: 'Request account deletion',
        },
        hub: {
            changeEmail: 'Change email address',
            changePhone: 'Change phone number',
            menuDescription: 'Phone, email and security settings',
            title: 'Account settings',
        },
    },
    changeEmail: {
        current: 'Your current email address',
        description:
            'We’ll send a verification code to your new email address. Make sure it’s correct.',
        invalid: 'Invalid email address.',
        new: 'Your new email address',
        otpDescription: 'Enter the verification code we sent to {email}.',
        success: 'Your email address has been changed.',
        title: 'Change email address',
        warning:
            'Once you change your email address, we’ll send account information to the new address.',
    },
    changePhone: {
        current: 'Your current phone number',
        description:
            'We’ll send a verification SMS to your new number. Make sure it’s correct.',
        new: 'Your new phone number',
        otpDescription: 'Enter the SMS verification code we sent to {phone}.',
        success:
            'Your phone number has been changed. You’ll need to log in again with your new number.',
        title: 'Change phone number',
        warning:
            'Once you change your phone number, you’ll need to log in again with your new number.',
    },
    communication: {
        description: 'Choose how Bishy can reach you.',
        email: 'Email notifications',
        error: 'Couldn’t load your communication preferences.',
        saved: 'Your preference has been saved.',
        sms: 'SMS notifications',
        title: 'Communication preferences',
    },
    contactChange: {
        acknowledge:
            'I’ve read the information notice and confirm that I’m the only user of this account.',
        continue: 'Continue',
        liability:
            'Remember, you’re legally responsible for all transactions made on your account!',
        send: 'Send code',
        steps: {
            confirm: 'Information',
            done: 'Result',
            otp: 'Verification',
            value: 'Details',
        },
        success: 'Done',
    },
    gates: {
        address: {
            description:
                'Please confirm your address to keep using our services.',
            identityNumber: 'Turkish ID number',
            serialNumber: 'Serial number',
            serialNumberInvalid: 'Invalid serial number.',
            submit: 'Verify my address',
            success: 'Your address has been verified.',
        },
        addressTitle: 'Address verification',
        attempts: {
            description: 'Recent failed login attempts on your account:',
            item: '{date} - {system}',
            ok: 'OK',
            title: 'Failed login attempts',
        },
        pin: {
            description:
                'For your security, please renew your PIN every 6 months.',
        },
        pinTitle: 'Renew your PIN',
    },
    login: {
        code: 'SMS code',
        codeDescription: 'Enter the 6-digit code sent to your phone.',
        description: 'Continue with your phone number and PIN.',
        phone: 'Phone number',
        pin: 'PIN',
        signUp: {
            appStore: 'App Store',
            note: 'Don’t have an account? Sign up in the mobile app:',
            playStore: 'Google Play',
        },
        title: 'Log in to Bishy',
    },
    profile: {
        details: {
            accountCode: 'Account code',
            email: 'Email',
            emailUnverified: 'Not verified',
            emailVerified: 'Verified',
            joined: 'Member since',
            phone: 'Phone',
            referenceCode: 'Invite code',
        },
        error: 'Couldn’t load your profile.',
        logout: {
            confirm: 'Log out',
            description: 'Are you sure you want to log out of your account?',
            title: 'Log out',
        },
        title: 'Profile',
        verifyEmail: 'Verify your email address',
    },
    tour: {
        done: 'Done',
        next: 'Next',
        previous: 'Back',
        profile: {
            description:
                'Find your profile details and extra menu options here.',
            title: 'My profile',
        },
        progress: '{current} / {total}',
        restart: 'Restart tour',
        skip: 'Skip tour',
    },
    verifyEmail: {
        description: 'Verify your email so you never miss a perk.',
        otpDescription: 'Enter the verification code sent to {email}.',
        send: 'Send code',
        sendDescription: 'Do you want to verify {email}?',
        success: 'Your email address has been verified.',
        title: 'Verify your email',
    },
} as const satisfies Translated<typeof source>
