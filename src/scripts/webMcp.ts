interface WebMcpTool {
  name: string
  description: string
  inputSchema: Record<string, unknown>
  execute: (input?: Record<string, unknown>) => Promise<unknown>
}

interface ModelContextApi {
  registerTool?: (tool: WebMcpTool) => unknown
}

type WebMcpWindow = Window & {
  __hmWebMcpInit?: boolean
}

const APP_IDS = ['eplayer-nova', 'yex', 'novasync', 'simple-btc'] as const

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(path, {
    headers: { Accept: 'application/json' }
  })
  if (!response.ok) {
    throw new Error(`Request failed for ${path}: ${response.status}`)
  }
  return (await response.json()) as T
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Unknown error'
}

export function initWebMcp(): void {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return
  }
  const mc = (navigator as unknown as { modelContext?: ModelContextApi })
    .modelContext
  if (!mc || typeof mc.registerTool !== 'function') return
  const hmWindow = window as WebMcpWindow
  if (hmWindow.__hmWebMcpInit) return
  hmWindow.__hmWebMcpInit = true

  const registerTool = mc.registerTool.bind(mc)

  const tools: WebMcpTool[] = [
    {
      name: 'get_site_index',
      description:
        'Return the machine-readable agent index of haritzmedina.com, including main pages, applications, and academic documents.',
      inputSchema: {
        type: 'object',
        properties: {
          section: {
            type: 'string',
            enum: ['pages', 'apps', 'academic_documents'],
            description: 'Optional catalog section to return.'
          }
        },
        additionalProperties: false
      },
      execute: async (input) => {
        try {
          const data =
            await fetchJson<Record<string, unknown>>('/api/index.json')
          const section =
            typeof input?.section === 'string' ? input.section : null
          if (section && section in data) {
            return {
              schema_version: data.schema_version,
              site: data.site,
              section,
              [section]: data[section]
            }
          }
          return data
        } catch (error) {
          return { error: errorMessage(error) }
        }
      }
    },
    {
      name: 'get_profile',
      description:
        'Return structured profile data for Haritz Medina: role, employer, education, research interests, biography, and contact links.',
      inputSchema: {
        type: 'object',
        properties: {},
        additionalProperties: false
      },
      execute: async () => {
        try {
          return await fetchJson<Record<string, unknown>>('/api/profile.json')
        } catch (error) {
          return { error: errorMessage(error) }
        }
      }
    },
    {
      name: 'list_projects',
      description:
        'List software projects by Haritz Medina with descriptions, upstream URLs, source repositories, and archived status.',
      inputSchema: {
        type: 'object',
        properties: {
          include_archived: {
            type: 'boolean',
            description:
              'Whether archived projects should be included. Defaults to true.'
          }
        },
        additionalProperties: false
      },
      execute: async (input) => {
        try {
          const data = await fetchJson<{
            projects?: Array<Record<string, unknown>>
            [key: string]: unknown
          }>('/api/projects.json')
          const includeArchived = input?.include_archived !== false
          const projects = (data.projects ?? []).filter(
            (project) => includeArchived || project.archived !== true
          )
          return {
            ...data,
            count: projects.length,
            projects
          }
        } catch (error) {
          return { error: errorMessage(error) }
        }
      }
    },
    {
      name: 'get_app_info',
      description:
        'Return the complete structured sheet for one application: platforms, features, privacy notes, installation links, and FAQs.',
      inputSchema: {
        type: 'object',
        properties: {
          app: {
            type: 'string',
            enum: [...APP_IDS],
            description: 'Application identifier.'
          }
        },
        required: ['app'],
        additionalProperties: false
      },
      execute: async (input) => {
        const app = typeof input?.app === 'string' ? input.app : ''
        if (!APP_IDS.includes(app as (typeof APP_IDS)[number])) {
          return {
            error: 'Unknown application',
            available_apps: [...APP_IDS]
          }
        }
        try {
          return await fetchJson<Record<string, unknown>>(
            `/api/apps/${app}.json`
          )
        } catch (error) {
          return { error: errorMessage(error) }
        }
      }
    },
    {
      name: 'search_research',
      description:
        'Search publications, theses, and presentations by Haritz Medina. Optionally filter by text query or document type.',
      inputSchema: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description:
              'Case-insensitive text to search in titles, citations, summaries, venues, and identifiers.'
          },
          type: {
            type: 'string',
            enum: ['publication', 'thesis', 'presentation'],
            description: 'Optional document type filter.'
          }
        },
        additionalProperties: false
      },
      execute: async (input) => {
        try {
          const data = await fetchJson<{
            publications?: Array<Record<string, unknown>>
            academic_documents?: Array<Record<string, unknown>>
          }>('/api/research.json')
          const query =
            typeof input?.query === 'string'
              ? input.query.trim().toLowerCase()
              : ''
          const type =
            typeof input?.type === 'string'
              ? input.type.trim().toLowerCase()
              : ''
          const items = [
            ...(data.publications ?? []).map((item) => ({
              ...item,
              kind: 'publication'
            })),
            ...(data.academic_documents ?? []).map((item) => ({
              ...item,
              kind: typeof item.type === 'string' ? item.type : 'document'
            }))
          ]
          const results = items.filter((item) => {
            const matchesType =
              !type ||
              item.kind === type ||
              (type === 'publication' && item.kind === 'publication')
            const matchesQuery =
              !query || JSON.stringify(item).toLowerCase().includes(query)
            return matchesType && matchesQuery
          })
          return {
            query: query || null,
            type: type || null,
            count: results.length,
            results
          }
        } catch (error) {
          return { error: errorMessage(error) }
        }
      }
    }
  ]

  for (const tool of tools) {
    try {
      registerTool(tool)
    } catch {
      // WebMCP registration is best-effort and must never break the page.
    }
  }
}
