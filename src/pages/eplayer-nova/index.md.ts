import { getAppMarkdown } from '../../data/aiDiscovery'

export function GET(): Response {
  return new Response(getAppMarkdown('eplayer-nova'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' }
  })
}
