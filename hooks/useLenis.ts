'use client'

import { useAnimation } from '@/components/providers/AnimationProvider'

export function useLenis() {
  const { lenis, isReady } = useAnimation()

  const scrollTo = (
    target: string | number | HTMLElement,
    options?: {
      offset?: number
      duration?: number
      immediate?: boolean
    }
  ) => {
    if (!lenis) return

    lenis.scrollTo(target, {
      offset: options?.offset ?? 0,
      duration: options?.duration,
      immediate: options?.immediate,
    })
  }

  const stop = () => lenis?.stop()
  const start = () => lenis?.start()

  return {
    lenis,
    isReady,
    scrollTo,
    stop,
    start,
  }
}
