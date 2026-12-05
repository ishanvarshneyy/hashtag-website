import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface RetroShaderBgProps {
  className?: string
  variant?: 'hero' | 'footer'
}

/**
 * Cursor-reactive WebGL Fluted-Glass & Y2K Plasma Shader
 * Inspired by the-nocodeshader's lenticular/fluted-glass & hero refraction,
 * tinted with the site's shared palette.
 */
export default function RetroShaderBg({
  className = '',
  variant = 'footer',
}: RetroShaderBgProps): JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' })
    } catch {
      return
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    renderer.setPixelRatio(dpr)
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)

    const styles = getComputedStyle(container)
    const paletteColor = (property: string) =>
      new THREE.Color().setStyle(styles.getPropertyValue(property).trim(), THREE.LinearSRGBColorSpace)

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uRes: { value: new THREE.Vector2(container.clientWidth || 1, container.clientHeight || 1) },
      uMode: { value: variant === 'hero' ? 1.0 : 0.0 },
      uCobalt: { value: paletteColor('--primary') },
      uPink: { value: paletteColor('--tertiary') },
      uLime: { value: paletteColor('--secondary') },
    }

    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `

    const fragmentShader = `
      precision mediump float;
      varying vec2 vUv;
      uniform float uTime;
      uniform vec2 uMouse;
      uniform vec2 uRes;
      uniform float uMode;
      uniform vec3 uCobalt;
      uniform vec3 uPink;
      uniform vec3 uLime;

      void main() {
        vec2 uv = vUv;
        float t = uTime * 0.45;

        // Vertical fluted-glass lens columns
        float cols = uMode > 0.5 ? 28.0 : 36.0;
        float flute = fract(uv.x * cols) - 0.5;
        float distMouse = length(uv - uMouse);
        float mouseWarp = exp(-distMouse * 3.2) * 0.16;

        // Refracted coordinate
        vec2 rUv = uv + vec2(flute * (0.035 + mouseWarp), sin(uv.y * 5.0 + t) * 0.02);

        // Flowing Y2K wave fields
        float w1 = sin(rUv.x * 6.0 + t + uMouse.x * 3.0) * cos(rUv.y * 4.0 - t * 0.7);
        float w2 = sin((rUv.x + rUv.y) * 5.0 - t * 1.1 + uMouse.y * 2.5);
        float mixVal = clamp(0.5 + 0.35 * w1 + 0.25 * w2, 0.0, 1.0);

        vec3 col = mix(uCobalt, uPink, smoothstep(0.15, 0.65, mixVal));
        col = mix(col, uLime, smoothstep(0.68, 0.96, mixVal + mouseWarp * 1.4));

        // Specular ridge along each fluted column
        float ridge = smoothstep(0.42, 0.5, abs(flute));
        col += ridge * 0.12;

        float alpha = uMode > 0.5 ? 0.12 : 0.10;
        gl_FragColor = vec4(col, alpha);
      }
    `

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
    })

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material)
    scene.add(quad)

    const resize = () => {
      if (!container) return
      const w = Math.max(1, container.clientWidth)
      const h = Math.max(1, container.clientHeight)
      renderer.setSize(w, h, false)
      uniforms.uRes.value.set(w, h)
    }
    resize()

    const ro = new ResizeObserver(resize)
    ro.observe(container)

    const targetMouse = new THREE.Vector2(0.5, 0.5)
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      targetMouse.x = THREE.MathUtils.clamp((e.clientX - rect.left) / rect.width, 0, 1)
      targetMouse.y = THREE.MathUtils.clamp(1.0 - (e.clientY - rect.top) / rect.height, 0, 1)
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    let rafId = 0
    const start = performance.now()
    const renderLoop = (now: number) => {
      if (!prefersReduced) {
        uniforms.uTime.value = (now - start) * 0.001
      }
      uniforms.uMouse.value.lerp(targetMouse, 0.08)
      renderer.render(scene, camera)
      rafId = requestAnimationFrame(renderLoop)
    }
    rafId = requestAnimationFrame(renderLoop)

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      quad.geometry.dispose()
      material.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [variant])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    />
  )
}
