'use client'

import { useEffect, useState } from 'react'

// True only after the first client render. Use it to delay anything that
// cannot be server-rendered identically (e.g. Swiper's loop mode, which
// duplicates slides on the client and breaks hydration).
export function useMounted() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  return mounted
}
