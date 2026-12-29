import { getAppLlmsTxt } from '../../data/aiDiscovery'

export function GET(): Response {
  return new Response(getAppLlmsTxt('simple-btc'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  })
}
