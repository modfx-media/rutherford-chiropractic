import { getRankedContentDetail, isRankedConfigured, listRankedContent, listRankedProjects } from './client'
import { COMMITTED_COVER_ALTS, committedCoverUrl } from './config'
import { getRankedCoverImage } from './cover'
import { fetchGoogleDocHtml } from './google-doc'
import {
  htmlToBlogPost,
  isBlogContentType,
  isRankedPostLive,
  publishDateFromRanked,
  slugFromTitle,
} from './html-to-post'
import { getLocalBlogPosts } from './local-posts'
import { connection } from 'next/server'
import { isProductionBuild } from '@/lib/cms/safe'
import { calendarBelongsToThisSite, isThisSiteArticle, projectBelongsToThisSite } from './this-site'
import type { BlogPostData, RankedContentDetail, RankedContentListItem } from './types'

export type { BlogPostData } from './types'

async function resolveArticleHtml(
  item: RankedContentListItem,
  detail: RankedContentDetail | null,
): Promise<string | null> {
  const fromRanked = detail?.content_body?.trim()
  if (fromRanked) return fromRanked
  const docUrl = detail?.document_url || detail?.source_url || item.document_url || item.source_url
  return fetchGoogleDocHtml(docUrl)
}

function relatedFromLocal(excludeSlug: string): { title: string; slug: string }[] {
  return [...getLocalBlogPosts()]
    .sort((a, b) => b.publishDate.localeCompare(a.publishDate))
    .filter((p) => p.slug !== excludeSlug)
    .slice(0, 3)
    .map((p) => ({ title: p.h1, slug: p.slug }))
}

function uniqueSlug(title: string, contentId: string, taken: Set<string>): string {
  const base = slugFromTitle(title)
  if (!taken.has(base)) return base
  const withId = `${base}-${contentId.slice(0, 8)}`
  if (!taken.has(withId)) return withId
  let i = 2
  while (taken.has(`${base}-${i}`)) i += 1
  return `${base}-${i}`
}

/**
 * Live Ranked posts. Returns [] only when Ranked is not configured for this site
 * or the calendar is deliberately refused. Throws on any Ranked or Google Docs
 * read failure, and when a live article has no readable body, so a partial or
 * empty list is never cached. Callers on public pages use `withRankedFallback`.
 */
export async function getLiveRankedBlogPosts(
  projectId?: string,
  opts: { generateCovers?: boolean; generateForSlug?: string } = {},
): Promise<BlogPostData[]> {
  if (!isRankedConfigured() && !projectId) return []
  const id = process.env.RANKED_PROJECT_ID
  if (!process.env.RANKED_API_KEY || !id) return []
  if (projectId && projectId !== id) {
    console.error('[ranked] ignoring content request for a different Ranked project')
    return []
  }

  {
    const projects = await listRankedProjects()
    const project = projects.find((p) => p.id === id)
    if (project && !projectBelongsToThisSite(project)) {
      console.error('[ranked] RANKED_PROJECT_ID is not this site — refusing other client calendar')
      return []
    }

    const items = await listRankedContent(id)
    const candidates = items.filter(
      (item) => isBlogContentType(item.content_type) && isRankedPostLive(item.status, item.scheduled_date),
    )
    if (!calendarBelongsToThisSite(candidates.map((item) => item.title))) {
      return []
    }
    const local = getLocalBlogPosts()
    const taken = new Set(local.map((p) => p.slug))
    const reservedCovers = new Set(local.map((p) => p.coverImage))
    const resolved = await Promise.all(
      candidates.map(async (item) => {
        // A failed detail or Google Doc read throws and fails the whole list.
        const detail = await getRankedContentDetail(item.id, id)
        const html = await resolveArticleHtml(item, detail)
        if (!html) {
          throw new Error(`[ranked] live article ${item.id} (${item.title}) has no readable body`)
        }
        const title = detail.title
        if (!isThisSiteArticle(title, html)) {
          console.error(`[ranked] skipping other-market article: ${title}`)
          return null
        }
        return { source: detail, html }
      }),
    )

    const posts: BlogPostData[] = []
    for (const row of resolved) {
      if (!row) continue
      const { source, html } = row
      const slug = uniqueSlug(source.title, source.id, taken)
      const post = htmlToBlogPost({
        title: source.title,
        html,
        description: source.description,
        publishDate: publishDateFromRanked(source.scheduled_date, source.created_at),
        slug,
        coverImage: source.featured_image_url,
      })
      if (!post) continue
      const localCover = committedCoverUrl(slug)
      if (localCover) {
        post.coverImage = localCover
        post.coverAlt = COMMITTED_COVER_ALTS[slug] || `${source.title} cover`
      } else if (source.featured_image_url) {
        post.coverImage = source.featured_image_url
        post.coverAlt = `${source.title} cover`
      } else {
        post.coverImage = await getRankedCoverImage({
          contentId: source.id,
          title: source.title,
          slug,
          generate: Boolean(opts.generateCovers) || opts.generateForSlug === slug,
          reservedUrls: reservedCovers,
        })
        post.coverAlt = `${source.title} cover`
      }
      post.relatedPosts = relatedFromLocal(slug)
      posts.push(post)
      taken.add(slug)
    }
    return posts
  }
}

export async function getLiveRankedBlogPost(slug: string): Promise<BlogPostData | undefined> {
  const posts = await getLiveRankedBlogPosts(undefined, { generateForSlug: slug })
  return posts.find((p) => p.slug === slug)
}

export async function getPublishedBlogPost(slug: string): Promise<BlogPostData | undefined> {
  const localSlugs = new Set(getLocalBlogPosts().map((p) => p.slug))
  if (localSlugs.has(slug)) return undefined
  return getLiveRankedBlogPost(slug)
}

export async function getPublishedBlogPosts(): Promise<BlogPostData[]> {
  const local = getLocalBlogPosts()
  const ranked = await getLiveRankedBlogPosts()
  const taken = new Set(local.map((p) => p.slug))
  const merged = [...local, ...ranked.filter((p) => !taken.has(p.slug))]
  return merged
}

export async function getPublishedBlogSlugs(): Promise<string[]> {
  const local = new Set(getLocalBlogPosts().map((p) => p.slug))
  const ranked = await getLiveRankedBlogPosts()
  return ranked.filter((p) => !local.has(p.slug)).map((p) => p.slug)
}

/**
 * Run a Ranked-backed read for a public page. On failure, fall back without
 * caching the fallback: at runtime the render becomes dynamic through
 * `connection()`, so ISR regeneration fails and the last good page is kept.
 * During `next build` the fallback is returned so the build still succeeds.
 */
export async function withRankedFallback<T>(read: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await read()
  } catch (err) {
    console.error('[ranked] read failed, serving fallback', err)
    if (!isProductionBuild()) await connection()
    return fallback
  }
}
