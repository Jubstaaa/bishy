import {
    DashboardProviders,
    ReauthDialog,
    RouteBoundary,
} from '@bishy/dashboard'
import { QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, useRoutes } from 'react-router'

import { appRoutes } from '@/routes'
import { type Services, ServicesProvider } from '@/services'

export function App({ services }: { services: Services }) {
    return (
        <ServicesProvider value={services}>
            <QueryClientProvider client={services.queryClient}>
                <BrowserRouter>
                    <DashboardProviders>
                        <AppRoutes />
                        <ReauthDialog secret="pin" services={services} />
                    </DashboardProviders>
                </BrowserRouter>
            </QueryClientProvider>
        </ServicesProvider>
    )
}

function AppRoutes() {
    return <RouteBoundary>{useRoutes(appRoutes)}</RouteBoundary>
}
