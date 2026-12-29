import { getLlmsTxt } from '../data/aiDiscovery'

export function GET(): Response {
  return new Response(getLlmsTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  })
}
