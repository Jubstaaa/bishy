import type { QueryClient } from '@tanstack/react-query'
import type { ComponentType } from 'react'

import { createMockApi, type MockApi } from '@bishy/mocks'
import { fireEvent, render, screen } from '@testing-library/react'
import { setupServer, type SetupServer } from 'msw/node'
import { afterAll, afterEach, beforeAll, beforeEach } from 'vitest'

import type { SessionServices } from './app/services'

export const MOCK_API_URL = 'http://localhost:3000'

export function useMockedApp<TServices extends SessionServices>({
    App,
    createServices,
}: {
    App: ComponentType<{ services: TServices }>
    createServices: (apiUrl: string) => TServices
}): {
    mock: MockApi
    open: (path: string) => void
    queryClient: () => QueryClient
    server: SetupServer
} {
    const mock = createMockApi(MOCK_API_URL)
    const server = setupServer(...mock.handlers)
    let services: TServices | undefined

    beforeAll(() => {
        server.listen({ onUnhandledFrame: 'error' })
    })
    beforeEach(() => {
        services = createServices(MOCK_API_URL)
        services.queryClient.setDefaultOptions({
            queries: { retry: false },
        })
    })
    afterEach(() => {
        services?.dispose()
        server.resetHandlers()
        mock.reset()
    })
    afterAll(() => {
        server.close()
    })

    return {
        mock,
        open: path => {
            if (!services) throw new Error('Services are not ready')
            window.history.pushState({}, '', path)
            render(<App services={services} />)
        },
        queryClient: () => {
            if (!services) throw new Error('Services are not ready')
            return services.queryClient
        },
        server,
    }
}

export function pickDate(label: string, date: Date): void {
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    fireEvent.change(screen.getByLabelText(label), {
        target: { value: `${String(date.getFullYear())}-${month}-${day}` },
    })
}
