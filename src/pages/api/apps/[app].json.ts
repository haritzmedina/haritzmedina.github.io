import { APP_IDS, getAppData, isAppId } from '../../../data/aiDiscovery'

export function getStaticPaths() {
  return APP_IDS.map((app) => ({ params: { app } }))
}

export function GET({ params }: { params: { app?: string } }): Response {
  const id = params.app ?? ''
  if (!isAppId(id)) {
    return new Response(
      `${JSON.stringify({ error: 'Unknown application', id }, null, 2)}\n`,
      {
        status: 404,
        headers: { 'Content-Type': 'application/json; charset=utf-8' }
      }
    )
  }
  return new Response(`${JSON.stringify(getAppData(id), null, 2)}\n`, {
    headers: { 'Content-Type': 'application/json; charset=utf-8' }
  })
}
