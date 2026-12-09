import type { customerFriends as source } from '../tr/customer-friends'
import type { Translated } from '../types'

export const customerFriends = {
    blocked: {
        actions: 'Blocked actions',
        detail: 'Block details',
        empty: {
            hint: 'You haven’t blocked any accounts.',
            title: 'No blocked accounts',
        },
        menuDescription: 'Manage accounts you’ve blocked',
        tip: 'Easily see the people you’ve blocked and manage their block settings.',
        title: 'Blocked accounts',
        unblock: 'Unblock',
        unblockAction: 'Unblock {action}',
        unblockDescription: 'Are you sure you want to remove this block?',
        unblocked: 'Block removed',
        unblockPerson: 'Remove all blocks',
    },
    friends: {
        add: {
            accountCode: 'Bishy ID',
            accountCodeInvalid: 'Bishy ID must be a 10-digit number.',
            added: 'Friend added.',
            email: 'Email address',
            emailInvalid: 'Enter a valid email address.',
            method: 'How do you want to add them?',
            methods: {
                accountCode: 'Add by Bishy ID',
                email: 'Add by email',
                phone: 'Add by phone number',
            },
            phone: 'Phone number',
            phoneInvalid: 'Enter a valid phone number.',
            submit: 'Add friend',
            tip: 'Easily add friends by Bishy ID, phone number, email or QR code.',
            title: 'Add friend',
        },
        delete: 'Remove',
        deleted: 'Friend removed.',
        deleteDescription:
            'Are you sure you want to remove this person from your friends list?',
        deleteTitle: 'Remove friend?',
        empty: {
            hint: 'Add friends to send them money quickly.',
            title: 'No friends yet',
        },
        invite: {
            copied: 'Invite link copied.',
            copy: 'Copy link',
            message:
                'Come on, start using Bishy too! Don’t miss out on the perks of the Bishy world.\n{url}',
            qrLabel: 'Invite link QR code',
            share: 'Share',
            subtitle:
                'Stronger, faster and more fun with friends! Enjoy campaigns and spend together.',
            title: 'Invite a friend',
        },
        loadMore: 'Show more',
        menuDescription: 'Manage, add and invite friends',
        noAccountCode: {
            hint: 'Your Bishy ID will appear here once your account is ready. Try refreshing this page in a while.',
            title: 'Your account code hasn’t been created yet',
        },
        tip: 'Quickly transfer money to anyone on your friends list.',
        title: 'My friends',
    },
    qr: {
        cameraBusy: 'The camera is being used by another app.',
        cameraDenied:
            'Camera permission wasn’t granted. You can allow it in your browser settings or upload a photo of the QR code.',
        cameraMissing: 'No camera found on this device.',
        cameraUnavailable:
            'Couldn’t open the camera. You can upload a photo of the QR code instead.',
        image: {
            hint: 'PNG or JPG photo',
            label: 'Upload QR photo',
            notFound: 'No QR code found in the photo.',
        },
        mine: {
            copied: 'Link copied.',
            copy: 'Copy link',
            label: 'My Bishy QR code',
            menuDescription: 'Show and share your QR code',
            message:
                'Here are my Bishy details:\n\nName\n{name}\n\nBishy ID\n{accountCode}\n{url}',
            share: 'Share',
            show: 'Show my QR code',
            tip: 'Show your QR code to start a money transfer, or share it.',
        },
        pay: {
            confirm: 'Pay',
            confirmDescription:
                'A payment will be made with the scanned QR code. Do you confirm?',
            confirmTitle: 'Confirm payment',
            error: 'Something went wrong while paying with QR.',
            loading: 'Processing your payment.',
            menuDescription: 'Scan a QR code to pay',
            noVirtualCard: {
                description:
                    'To pay with QR, you need to create a virtual card.',
                title: 'No virtual card found',
            },
            retry: 'Scan again',
            scanned: 'QR code scanned.',
            success: 'Your payment was successful.',
            title: 'Pay with QR',
        },
        scan: 'Scan QR',
        scannerTip: 'Place the QR code inside the frame to scan.',
        scanTitle: 'Scan QR code',
        send: 'Send with QR',
    },
} as const satisfies Translated<typeof source>
