import { ImageThumb } from '@bishy/dashboard'
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@bishy/ui/components/card'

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
        <Card>
            <CardHeader>
                <CardTitle>{role}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                    {image === undefined ? null : <ImageThumb image={image} />}
                    <span className="font-medium">{name}</span>
                </div>
                <a
                    className="underline"
                    href={`tel:${phone.replaceAll(' ', '')}`}>
                    {phone}
                </a>
                <a className="underline" href={`mailto:${email}`}>
                    {email}
                </a>
            </CardContent>
        </Card>
    )
}
