import { ImageThumb } from '@bishy/dashboard'
import { Card } from '@bishy/ui/kit'

export function ContactCard({
    email,
    image,
    name,
    phone,
    role,
}: {
    email: string
    image?: unknown
    name: string
    phone: string
    role: string
}) {
    return (
        <Card title={role}>
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                    {image === undefined ? null : <ImageThumb image={image} />}
                    <span className="font-medium text-ui-primary">{name}</span>
                </div>
                <a
                    className="text-brand-secondary underline"
                    href={`tel:${phone.replaceAll(' ', '')}`}>
                    {phone}
                </a>
                <a
                    className="text-brand-secondary underline"
                    href={`mailto:${email}`}>
                    {email}
                </a>
            </div>
        </Card>
    )
}
