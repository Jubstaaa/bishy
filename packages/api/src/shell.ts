import './jitless'
import { client as shellClient } from './generated-shell/client.gen'
import { client } from './generated/client.gen'

export * from './generated-shell'
export * from './generated-shell/@tanstack/react-query.gen'
export { shellClient }

export const clients = [client, shellClient] as const
