'use client'

import { useState, useEffect, useCallback } from 'react'
import Splash from '@/components/sections/Splash'

const STORAGE_KEY = 'splash_shown'

export default function SplashProvider({ children }: { children: React.ReactNode }) {
  const [showSplash, setShowSplash] = useState(false)

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem(STORAGE_KEY)
    if (!alreadyShown) {
      setShowSplash(true)
    }
  }, [])

  const handleComplete = useCallback(() => {
    sessionStorage.setItem(STORAGE_KEY, 'true')
    setShowSplash(false)
  }, [])

  return (
    <>
      {showSplash && <Splash onComplete={handleComplete} />}
      {children}
    </>
  )
}
