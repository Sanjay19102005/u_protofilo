/**
 * Performance Optimization Utilities
 * Includes lazy loading, image optimization, and code splitting helpers
 */

/**
 * Lazy load images with intersection observer
 * Usage: <img src={image} loading="lazy" alt="description" />
 */
export function setupLazyLoading() {
  if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[loading="lazy"]')
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target as HTMLImageElement
          img.src = img.dataset.src || img.src
          img.classList.add('loaded')
          imageObserver.unobserve(img)
        }
      })
    }, {
      rootMargin: '50px 0px',
      threshold: 0.01,
    })

    images.forEach((img) => imageObserver.observe(img))
  }
}

/**
 * Prefetch resources for faster navigation
 */
export function prefetchResources(urls: string[]) {
  urls.forEach((url) => {
    const link = document.createElement('link')
    link.rel = 'prefetch'
    link.href = url
    document.head.appendChild(link)
  })
}

/**
 * Debounce function for scroll/resize events
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number,
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null
  return function (...args: Parameters<T>) {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

/**
 * Throttle function for high-frequency events
 */
export function throttle<T extends (...args: unknown[]) => unknown>(
  func: T,
  limit: number,
): (...args: Parameters<T>) => void {
  let inThrottle: boolean
  return function (...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => {
        inThrottle = false
      }, limit)
    }
  }
}

/**
 * Web Vitals monitoring (for Lighthouse optimization)
 */
export function monitorWebVitals() {
  // Largest Contentful Paint (LCP)
  const observer = new PerformanceObserver((list) => {
    const entries = list.getEntries()
    const lastEntry = entries[entries.length - 1] as any
    console.log('LCP:', lastEntry.renderTime || lastEntry.startTime || 0)
  })

  observer.observe({ entryTypes: ['largest-contentful-paint'] })

  // Cumulative Layout Shift (CLS)
  let clsValue = 0
  const clsObserver = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (!(entry as any).hadRecentInput) {
        clsValue += (entry as any).value
        console.log('CLS:', clsValue)
      }
    }
  })

  clsObserver.observe({ type: 'layout-shift', buffered: true })

  // First Input Delay (FID)
  const fidObserver = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      console.log('FID:', (entry as any).processingDuration)
    }
  })

  fidObserver.observe({ type: 'first-input', buffered: true })
}

/**
 * Cache busting for service workers and resources
 */
export function getCacheBustedUrl(url: string): string {
  const cacheKey = new Date().getTime()
  return `${url}?cache=${cacheKey}`
}

/**
 * Progressive Image Loading
 */
export function createProgressiveImage(
  src: string,
  blurSrc: string,
  alt: string,
): HTMLImageElement {
  const img = document.createElement('img')
  img.src = blurSrc
  img.alt = alt
  img.loading = 'lazy'

  const highResImg = new Image()
  highResImg.onload = () => {
    img.src = src
  }
  highResImg.src = src

  return img
}

/**
 * Request animation frame wrapper for smooth animations
 */
export function scheduleAnimationFrame(callback: FrameRequestCallback): number {
  return requestAnimationFrame(callback)
}

export default {
  setupLazyLoading,
  prefetchResources,
  debounce,
  throttle,
  monitorWebVitals,
  getCacheBustedUrl,
  createProgressiveImage,
  scheduleAnimationFrame,
}
