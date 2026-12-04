import { customerFriendGetFriendsOptions } from '@bishy/api'
import { Button } from '@bishy/ui/components/button'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'

export function RecipientFriends({
    onPick,
}: {
    onPick: (friendId: string) => void
}) {
    const { data } = useQuery(customerFriendGetFriendsOptions())
    if (!data?.items.length) return null
    return (
        <section
            aria-label={t('customer.money.friends')}
            className="flex flex-col gap-2">
            <h2 className="text-sm font-medium text-foreground">
                {t('customer.money.friends')}
            </h2>
            <ul className="flex flex-wrap gap-2">
                {data.items.map(friend => (
                    <li key={friend.id}>
                        <Button
                            onClick={() => {
                                onPick(friend.id)
                            }}
                            type="button"
                            variant="outline">
                            {friend.name} {friend.surname}
                        </Button>
                    </li>
                ))}
            </ul>
        </section>
    )
}
