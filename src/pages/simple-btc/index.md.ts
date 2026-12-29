import { getAppMarkdown } from '../../data/aiDiscovery'

export function GET(): Response {
  return new Response(getAppMarkdown('simple-btc'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' }
  })
}
