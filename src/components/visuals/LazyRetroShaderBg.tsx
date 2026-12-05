import { Suspense, lazy, useEffect, useState } from 'react'

const RetroShaderBg = lazy(() => import('./RetroShaderBg'))

interface LazyRetroShaderBgProps {
  className?: string
  variant?: 'hero' | 'footer'
}

export default function LazyRetroShaderBg({
  className = '',
  variant = 'footer',
}: LazyRetroShaderBgProps): JSX.Element | null {
  const [shouldRender, setShouldRender] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return
    // Defer WebGL initialization slightly so above-the-fold text & layout paint first
    const id = window.setTimeout(() => setShouldRender(true), 120)
    return () => window.clearTimeout(id)
  }, [])

  if (!shouldRender) return null

  return (
    <Suspense fallback={null}>
      <RetroShaderBg className={className} variant={variant} />
    </Suspense>
  )
}
