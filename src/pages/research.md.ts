import { getMarkdownPage } from '../data/aiDiscovery'

export function GET(): Response {
  return new Response(getMarkdownPage('research'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' }
  })
}
