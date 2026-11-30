import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { z } from 'zod'

import { App } from '@/App'
import { env } from '@/env'
import { createServices } from '@/services'

import './index.css'

z.config(z.locales.tr())

const root = document.getElementById('root')
if (!root) throw new Error('Missing #root element')

createRoot(root).render(
    <StrictMode>
        <App services={createServices(env.VITE_API_URL)} />
    </StrictMode>
)
