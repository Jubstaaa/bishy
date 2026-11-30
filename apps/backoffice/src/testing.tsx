import { createMockApi, employeeProfile, type MockApi } from '@bishy/mocks'
import { render } from '@testing-library/react'
import { setupServer, type SetupServer } from 'msw/node'
import { afterAll, afterEach, beforeAll, beforeEach } from 'vitest'

import { App } from '@/App'
import { createServices, type Services } from '@/services'

export const API_URL = 'http://localhost:3000'

export function useMockedApp(): {
    mock: MockApi
    open: (path: string) => void
    server: SetupServer
} {
    const mock = createMockApi(API_URL)
    const server = setupServer(...mock.handlers)
    let services: Services | undefined

    beforeAll(() => {
        server.listen({ onUnhandledFrame: 'error' })
    })
    beforeEach(() => {
        services = createServices(API_URL)
    })
    afterEach(() => {
        services?.dispose()
        server.resetHandlers()
        Object.assign(mock.state, {
            accessExpired: false,
            permissions: [...employeeProfile.permissions],
            signedIn: false,
        })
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
        server,
    }
}
