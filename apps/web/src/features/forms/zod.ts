import { z } from 'zod'
import { tr } from 'zod/locales'

z.config({ ...tr(), jitless: true })

export { z }
