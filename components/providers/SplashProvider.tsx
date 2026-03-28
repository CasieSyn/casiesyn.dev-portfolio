'use client'

import { useState, useEffect, useCallback } from 'react'
import Splash from '@/components/sections/Splash'

const STORAGE_KEY = 'splash_shown'

export default function SplashProvider({ children }: { children: React.ReactNode }) {
  const [showSplash, setShowSplash] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem(STORAGE_KEY)
    if (!alreadyShown) {
      setShowSplash(true)
    }
    setMounted(true)
  }, [])

  const handleComplete = useCallback(() => {
    sessionStorage.setItem(STORAGE_KEY, 'true')
    setShowSplash(false)
  }, [])

  if (!mounted) return null

  return (
    <>
      {showSplash && <Splash onComplete={handleComplete} />}
      <div style={showSplash ? { visibility: 'hidden' } : undefined}>{children}</div>
    </>
  )
}
