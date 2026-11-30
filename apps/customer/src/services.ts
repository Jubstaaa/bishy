import { createSessionServices, type SessionServices } from '@bishy/dashboard'

export type Services = SessionServices

export function createServices(apiUrl: string): Services {
    return createSessionServices({ apiUrl, userType: 'customer' })
}
