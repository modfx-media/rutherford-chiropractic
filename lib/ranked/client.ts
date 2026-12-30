import {
  RANKED_CACHE_TAG,
  type RankedContentDetail,
  type RankedContentListItem,
  type RankedDetailResponse,
  type RankedListResponse,
  type RankedProject,
  type RankedProjectsResponse,
} from './types'

const RANKED_BASE = 'https://app.ranked.ai/api/v1'

/** Ranked is given 10 seconds per request. A hung request must fail, not stall the render. */
const RANKED_TIMEOUT_MS = 10000

function rankedConfig() {
  return {
    apiKey: process.env.RANKED_API_KEY,
    projectId: process.env.RANKED_PROJECT_ID,
  }
}

export function isRankedConfigured(): boolean {
  const { apiKey, projectId } = rankedConfig()
  return Boolean(apiKey && projectId)
}

export function hasRankedApiKey(): boolean {
  return Boolean(rankedConfig().apiKey)
}

/** Always this site's RANKED_PROJECT_ID. Never load another client's calendar. */
function thisProjectId(projectId?: string): string | undefined {
  const configured = rankedConfig().projectId
  if (!configured) return undefined
  if (projectId && projectId !== configured) {
    console.error('[ranked] refusing content for a project other than RANKED_PROJECT_ID')
    return undefined
  }
  return configured
}

async function rankedGet<T>(path: string): Promise<T> {
  const { apiKey } = rankedConfig()
  if (!apiKey) throw new Error('RANKED_API_KEY is not set')

  // Throws on network errors, timeouts, non-OK responses and unreadable bodies.
  // Callers on public pages decide whether to fall back; nothing here returns [].
  const res = await fetch(`${RANKED_BASE}${path}`, {
    headers: { Authorization: `Bearer ${apiKey}` },
    signal: AbortSignal.timeout(RANKED_TIMEOUT_MS),
    next: { revalidate: 300, tags: [RANKED_CACHE_TAG] },
  })

  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`Ranked API ${res.status} ${path}: ${text.slice(0, 200)}`)
  }

  return (await res.json()) as T
}

/** A 200 response without a data array is a failed read, not an empty calendar. */
function pageOf<T>(data: unknown, path: string): T[] {
  if (!Array.isArray(data)) throw new Error(`Ranked API returned no data array for ${path}`)
  return data as T[]
}

export async function listRankedProjects(): Promise<RankedProject[]> {
  if (!hasRankedApiKey()) throw new Error('RANKED_API_KEY is not set')

  const items: RankedProject[] = []
  for (let offset = 0; offset < 500; offset += 50) {
    const path = `/projects?limit=50&offset=${offset}`
    const json = await rankedGet<RankedProjectsResponse>(path)
    const page = pageOf<RankedProject>(json.data, path)
    items.push(...page)
    if (page.length < 50) break
  }
  return items
}

export async function listRankedContent(projectId?: string, limit = 50): Promise<RankedContentListItem[]> {
  const id = thisProjectId(projectId)
  if (!id) throw new Error('RANKED_PROJECT_ID is not set for this site')

  const items: RankedContentListItem[] = []
  const pageSize = Math.min(limit, 50)
  for (let offset = 0; offset < 1000; offset += pageSize) {
    const path = `/projects/${id}/content?limit=${pageSize}&offset=${offset}`
    const json = await rankedGet<RankedListResponse>(path)
    const page = pageOf<RankedContentListItem>(json.data, path)
    items.push(...page)
    if (page.length < pageSize) break
  }
  return items
}

export async function getRankedContentDetail(
  contentId: string,
  projectId?: string,
): Promise<RankedContentDetail> {
  const id = thisProjectId(projectId)
  if (!id) throw new Error('RANKED_PROJECT_ID is not set for this site')

  const path = `/projects/${id}/content/${contentId}`
  const json = await rankedGet<RankedDetailResponse>(path)
  if (!json.data) throw new Error(`Ranked API returned no detail for ${path}`)
  return json.data
}
