import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { getLlmsFullTxt } from '../data/aiDiscovery'

const DOCS_DIR = join(process.cwd(), 'public', 'assets', 'docs')

function readSummary(fileName: string): string {
  const raw = readFileSync(join(DOCS_DIR, fileName), 'utf8')
  return raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').trim()
}

export function GET(): Response {
  const body = getLlmsFullTxt({
    phd: readSummary('phd-thesis-summary.md'),
    master: readSummary('master-thesis-summary.md'),
    bachelor: readSummary('bachelor-thesis-summary.md')
  })
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  })
}
