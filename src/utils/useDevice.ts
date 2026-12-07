import { useEffect, useState } from 'react'

export type DeviceType = 'phone' | 'tablet' | 'desktop'

export interface DeviceProfile {
  deviceType: DeviceType
  /** True for smartphones / compact mobile viewports */
  isMobile: boolean
  /** True on phones and tablets (no primary hover mouse) */
  isTouch: boolean
  /** True when primary input supports hover + fine pointer (mouse / trackpad) */
  canHover: boolean
  /** Viewport is taller than wide (portrait phone or vertical split) */
  isPortrait: boolean
  /** Weak phone / data saver / reduced motion: minimize heavy animations */
  isLowPower: boolean
}

export function detectDevice(): DeviceProfile {
  if (typeof window === 'undefined') {
    return {
      deviceType: 'desktop',
      isMobile: false,
      isTouch: false,
      canHover: true,
      isPortrait: false,
      isLowPower: false,
    }
  }

  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches
  const hasTouchPoints = 'ontouchstart' in window || navigator.maxTouchPoints > 0
  const isTouch = coarsePointer || (!canHover && hasTouchPoints)

  const width = window.innerWidth
  const height = window.innerHeight
  const isPortrait = height > width
  const isMobileUA =
    /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
    (/iPad|Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1 && !canHover)

  let deviceType: DeviceType = 'desktop'
  if (width < 768 || (isMobileUA && coarsePointer && Math.min(width, height) < 600)) {
    deviceType = 'phone'
  } else if (!canHover && (isMobileUA || hasTouchPoints) && width <= 1280) {
    deviceType = 'tablet'
  }

  const isMobile = deviceType === 'phone'

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const nav = navigator as any
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const saveData = Boolean(nav.connection?.saveData)
  const weakCpu = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4
  const weakRam = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2
  const isLowPower = reducedMotion || saveData || (isMobile && (weakCpu || weakRam))

  return {
    deviceType,
    isMobile,
    isTouch,
    canHover,
    isPortrait,
    isLowPower,
  }
}

export function syncDeviceAttributes(profile?: DeviceProfile): DeviceProfile {
  const next = profile ?? detectDevice()
  if (typeof document !== 'undefined') {
    const root = document.documentElement
    root.dataset.device = next.isMobile ? 'mobile' : 'desktop'
    root.dataset.tier = next.deviceType
    root.dataset.hover = next.canHover ? 'hover' : 'none'
    root.dataset.orientation = next.isPortrait ? 'portrait' : 'landscape'
    root.dataset.power = next.isLowPower ? 'low' : 'normal'
  }
  return next
}

/**
 * Detects whether the visitor is on a phone, tablet, or laptop/desktop PC,
 * syncs data attributes on `<html>` so CSS avoids touch/hover glitches,
 * and returns reactive layout flags for resize & orientation changes.
 */
export function useDevice(): DeviceProfile {
  const [device, setDevice] = useState<DeviceProfile>(() => syncDeviceAttributes())

  useEffect(() => {
    const update = () => {
      const next = syncDeviceAttributes()
      setDevice((prev) =>
        prev.deviceType === next.deviceType &&
        prev.isMobile === next.isMobile &&
        prev.isTouch === next.isTouch &&
        prev.canHover === next.canHover &&
        prev.isPortrait === next.isPortrait &&
        prev.isLowPower === next.isLowPower
          ? prev
          : next,
      )
    }
    update()
    window.addEventListener('resize', update, { passive: true })
    window.addEventListener('orientationchange', update, { passive: true })
    return () => {
      window.removeEventListener('resize', update)
      window.removeEventListener('orientationchange', update)
    }
  }, [])

  return device
}
