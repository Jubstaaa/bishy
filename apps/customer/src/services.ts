import { createSessionServices, type SessionServices } from '@bishy/dashboard'
import { createContext, use } from 'react'

export type Services = SessionServices

const ServicesContext = createContext<Services | undefined>(undefined)

export const ServicesProvider = ServicesContext.Provider

export function createServices(apiUrl: string): Services {
    return createSessionServices({ apiUrl, userType: 'customer' })
}

export function useServices(): Services {
    const services = use(ServicesContext)
    if (!services) throw new Error('ServicesProvider is missing')
    return services
}
