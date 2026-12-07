const CRUD = ['Create', 'Delete', 'Display', 'Update']

export const APP_CONTENT_PERMISSIONS = [
    ...[
        'Cashback',
        'ChangelogStory',
        'Currency',
        'FortuneWheel',
        'Product',
        'ProductStock',
        'Splash',
        'Story',
        'StoryCategory',
    ].flatMap(name => [
        ...CRUD.map(action => `${action}${name}`),
        `Display${name}Detail`,
    ]),
    'DisplayUserFortuneWheel',
    'PurchaseHistory',
]
