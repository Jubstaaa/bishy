import { vposDeps } from '@/server/cloudflare'
import { vposSchema } from '@/server/definitions'
import { handleForm } from '@/server/forms'

export const dynamic = 'force-dynamic'

export function POST(request: Request): Promise<Response> {
    return handleForm(request, vposSchema, vposDeps())
}
