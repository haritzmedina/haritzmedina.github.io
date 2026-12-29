export interface PreloadCandidate {
  src: string
  srcset?: string
  sizes?: string
}

interface NetworkInformationLike {
  saveData?: boolean
  effectiveType?: string
}

type NavigatorWithConnection = Navigator & {
  connection?: NetworkInformationLike
}

interface IdleWindow extends Window {
  __hmAssetPreloaderInit?: boolean
  requestIdleCallback?: (
    callback: () => void,
    options?: { timeout?: number }
  ) => number
}

const MAX_CONCURRENT = 2
const IDLE_FALLBACK_MS = 900
const IDLE_TIMEOUT_MS = 2500

const AUTO_PRELOAD_SELECTOR = [
  '[data-carousel] img',
  '[data-steps] img',
  '.compare-frame img',
  '.hero-shot-light img'
].join(', ')

const queue: PreloadCandidate[] = []
const seenSources = new Set<string>()
let activeLoads = 0
let idleReady = false
let idleRequested = false

function canPreload(): boolean {
  const connection = (navigator as NavigatorWithConnection).connection
  if (!connection) return true
  if (connection.saveData === true) return false
  return !(
    connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g'
  )
}

function normalizeCandidate(
  candidate: PreloadCandidate
): PreloadCandidate | null {
  const src = candidate.src?.trim()
  if (!src) return null
  return {
    src,
    srcset: candidate.srcset?.trim() || undefined,
    sizes: candidate.sizes?.trim() || undefined
  }
}

function preloadImage(candidate: PreloadCandidate, onDone: () => void): void {
  const image = new Image()
  let settled = false

  const finish = (): void => {
    if (settled) return
    settled = true
    image.onload = null
    image.onerror = null
    window.setTimeout(onDone, 0)
  }

  image.onload = finish
  image.onerror = finish
  image.decoding = 'async'

  if (candidate.sizes) image.sizes = candidate.sizes
  if (candidate.srcset) image.srcset = candidate.srcset
  image.src = candidate.src

  if (image.complete && image.naturalWidth > 0) finish()
}

function pumpQueue(): void {
  if (!idleReady || !canPreload()) return
  while (activeLoads < MAX_CONCURRENT && queue.length > 0) {
    const next = queue.shift()
    if (!next) break
    activeLoads += 1
    preloadImage(next, () => {
      activeLoads -= 1
      pumpQueue()
    })
  }
}

function requestIdlePump(): void {
  if (idleReady) {
    pumpQueue()
    return
  }
  if (idleRequested) return
  idleRequested = true

  const win = window as IdleWindow
  const scheduleIdle = (): void => {
    const start = (): void => {
      idleReady = true
      pumpQueue()
    }
    if (typeof win.requestIdleCallback === 'function') {
      win.requestIdleCallback(start, { timeout: IDLE_TIMEOUT_MS })
    } else {
      window.setTimeout(start, IDLE_FALLBACK_MS)
    }
  }

  if (document.readyState === 'complete') {
    scheduleIdle()
  } else {
    window.addEventListener('load', scheduleIdle, { once: true })
  }
}

export function scheduleImagePreload(candidates: PreloadCandidate[]): void {
  if (!canPreload()) return

  let added = false
  for (const candidate of candidates) {
    const normalized = normalizeCandidate(candidate)
    if (!normalized) continue
    if (seenSources.has(normalized.src)) continue
    seenSources.add(normalized.src)
    queue.push(normalized)
    added = true
  }

  if (added) requestIdlePump()
}

function isHiddenImage(image: HTMLImageElement): boolean {
  if (image.closest('[hidden]')) return true
  if (image.getClientRects().length === 0) return true
  const style = window.getComputedStyle(image)
  return style.display === 'none' || style.visibility === 'hidden'
}

function collectAutoCandidates(): PreloadCandidate[] {
  const candidates: PreloadCandidate[] = []
  document
    .querySelectorAll<HTMLImageElement>(AUTO_PRELOAD_SELECTOR)
    .forEach((image) => {
      const loading = (image.getAttribute('loading') || '').toLowerCase()
      if (loading !== 'lazy' && !isHiddenImage(image)) return
      const src = image.getAttribute('src') || image.currentSrc || image.src
      if (!src) return
      candidates.push({
        src,
        srcset: image.getAttribute('srcset') || undefined,
        sizes: image.getAttribute('sizes') || undefined
      })
    })
  return candidates
}

export function initBackgroundPreloading(
  extraCandidates: PreloadCandidate[] = []
): void {
  const win = window as IdleWindow
  if (win.__hmAssetPreloaderInit) return
  win.__hmAssetPreloaderInit = true
  if (!canPreload()) return
  scheduleImagePreload([...collectAutoCandidates(), ...extraCandidates])
}
