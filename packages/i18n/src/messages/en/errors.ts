import type { errors as source } from '../tr/errors'
import type { Translated } from '../types'

export const errors = {
    actionFailed: 'Action couldn’t be completed',
    actionSucceeded: 'Action completed',
    blocked: 'Your account is currently disabled. Please contact support.',
    chunk: 'The page couldn’t load. A new version may have been released, so refresh the page.',
    conflict: 'This record already exists or conflicts with another action.',
    crash: 'The app ran into an unexpected error. Refreshing the page usually fixes it.',
    crashTitle: 'Something went wrong',
    forbidden: 'You don’t have permission to do this.',
    home: 'Back to home',
    network: 'Couldn’t connect. Check your internet connection and try again.',
    notFound: 'We couldn’t find the record you’re looking for.',
    offline:
        'You’re offline. Your actions will resume once you’re back online.',
    rateLimited: 'Too many attempts. Wait a moment and try again.',
    rateLimitedAfter:
        'Too many attempts. Try again in {seconds, plural, one {{seconds} second} other {{seconds} seconds}}.',
    reload: 'Refresh page',
    server: 'Something went wrong on the server. Try again shortly.',
    succeeded: 'Success',
    supportCode: 'Support code: {code}',
    timeout: 'The request timed out. Try again shortly.',
    unauthorized: 'Your session has expired. Please sign in again.',
    uncertainOutcome:
        'The result of this action is unclear. Check your transactions.',
    unknown: 'Something went wrong. Try again shortly.',
    validation: 'Check the information you entered.',
} as const satisfies Translated<typeof source>
