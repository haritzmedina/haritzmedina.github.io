import { getAgentIndex } from '../../data/aiDiscovery'

export function GET(): Response {
  return new Response(`${JSON.stringify(getAgentIndex(), null, 2)}\n`, {
    headers: { 'Content-Type': 'application/json; charset=utf-8' }
  })
}
