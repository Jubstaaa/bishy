const CRUD = ['Create', 'Delete', 'Display', 'Update']

export const APP_CONTENT_PERMISSIONS = [
    ...['Currency', 'FortuneWheel', 'Splash'].flatMap(name => [
        ...CRUD.map(action => `${action}${name}`),
        `Display${name}Detail`,
    ]),
    'DisplayUserFortuneWheel',
]
