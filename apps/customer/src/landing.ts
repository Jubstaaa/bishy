import { z } from 'zod'

const origin = z.url().parse(import.meta.env.VITE_LANDING_URL)

export const landingUrl = (path: string) => new URL(path, origin).href
