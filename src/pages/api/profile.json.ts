import { getProfileData } from '../../data/aiDiscovery'

export function GET(): Response {
  return new Response(`${JSON.stringify(getProfileData(), null, 2)}\n`, {
    headers: { 'Content-Type': 'application/json; charset=utf-8' }
  })
}
