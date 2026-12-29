import { getAppLlmsTxt } from '../../data/aiDiscovery'

export function GET(): Response {
  return new Response(getAppLlmsTxt('novasync'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  })
}
