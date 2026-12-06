const CRUD = ['Create', 'Delete', 'Display', 'Update']

export const APP_CONTENT_PERMISSIONS = [
    ...['Cashback', 'Currency', 'FortuneWheel', 'Splash'].flatMap(name => [
        ...CRUD.map(action => `${action}${name}`),
        `Display${name}Detail`,
    ]),
    'DisplayUserFortuneWheel',
]
