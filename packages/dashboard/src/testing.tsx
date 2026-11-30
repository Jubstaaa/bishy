import type { QueryClient } from '@tanstack/react-query'
import type { ComponentType } from 'react'

import { createMockApi, type MockApi } from '@bishy/mocks'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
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

const MONTH_FORMAT = new Intl.DateTimeFormat('tr-TR', { month: 'long' })

export async function pickDate(label: string, date: Date): Promise<void> {
    await userEvent.click(
        screen.getByRole('button', { name: new RegExp(label) })
    )
    const dialog = await screen.findByRole('dialog')
    const today = new Date()
    const months =
        (date.getFullYear() - today.getFullYear()) * 12 +
        date.getMonth() -
        today.getMonth()
    const step = within(dialog).getByRole('button', {
        name: months > 0 ? 'Sonraki' : 'Önceki',
    })
    for (let index = 0; index < Math.abs(months); index += 1)
        await userEvent.click(step)
    await userEvent.click(
        within(dialog).getByRole('button', {
            name: new RegExp(
                `(^|\\s)${String(date.getDate())} ${MONTH_FORMAT.format(date)} ${String(date.getFullYear())}`
            ),
        })
    )
}
