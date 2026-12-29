import { getResearchData } from '../../data/aiDiscovery'

export function GET(): Response {
  return new Response(`${JSON.stringify(getResearchData(), null, 2)}\n`, {
    headers: { 'Content-Type': 'application/json; charset=utf-8' }
  })
}
