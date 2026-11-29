import { contactDeps } from '@/server/cloudflare'
import { contactSchema } from '@/server/definitions'
import { handleForm } from '@/server/forms'

export const dynamic = 'force-dynamic'

export function POST(request: Request): Promise<Response> {
    return handleForm(request, contactSchema, contactDeps())
}
