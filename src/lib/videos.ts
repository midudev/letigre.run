// Los pósteres siguen visibles si se bloquea el autoplay o se ahorran datos.
export function observeVideos() {
  const connection = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string }
    }
  ).connection
  if (
    connection?.saveData ||
    /^(slow-)?2g$/.test(connection?.effectiveType ?? '')
  )
    return

  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const visible = new Set<HTMLVideoElement>()
  const sync = (video: HTMLVideoElement) => {
    if (document.hidden || motion.matches || !visible.has(video)) {
      video.pause()
    } else {
      video.play().catch(() => {})
    }
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement
        if (entry.isIntersecting) visible.add(video)
        else visible.delete(video)
        sync(video)
      }
    },
    { threshold: 0.1 },
  )

  for (const video of document.querySelectorAll<HTMLVideoElement>(
    '[data-loop]',
  )) {
    const poster = video.parentElement!.querySelector<HTMLElement>(
      '[data-video-poster]',
    )!
    // Safari puede retirar el póster nativo antes de que haya píxeles de vídeo.
    const handoff = () =>
      requestAnimationFrame(() => {
        poster.hidden = true
      })
    if (typeof video.requestVideoFrameCallback === 'function') {
      video.requestVideoFrameCallback(handoff)
    } else {
      video.addEventListener('playing', () => requestAnimationFrame(handoff), {
        once: true,
      })
    }
    const bar = video.parentElement!.querySelector<HTMLElement>(
      '[data-video-progress]',
    )
    if (bar)
      video.addEventListener('timeupdate', () => {
        if (video.duration)
          bar.style.transform = `scaleX(${video.currentTime / video.duration})`
      })
    observer.observe(video)
  }

  const refresh = () => visible.forEach(sync)
  document.addEventListener('visibilitychange', refresh)
  motion.addEventListener('change', refresh)
}
