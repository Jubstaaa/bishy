import { mountDashboard } from '@bishy/dashboard'
import { createMockApi } from '@bishy/mocks'
import { setupWorker } from 'msw/browser'

import { App } from '../src/App'
import { createServices } from '../src/services'

import '../src/index.css'

const params = new URLSearchParams(location.search)
const mock = createMockApi(location.origin)
mock.state.signedIn = params.get('guest') !== '1'
if (params.get('mode') === 'dark') localStorage.setItem('bishy.theme', 'dark')
else localStorage.removeItem('bishy.theme')
await setupWorker(...mock.handlers).start({
    onUnhandledRequest: 'bypass',
    serviceWorker: { url: '/.shoot/mockServiceWorker.js' },
})
history.replaceState(null, '', params.get('p') ?? '/')
mountDashboard({ App, createServices, env: { VITE_API_URL: location.origin } })
