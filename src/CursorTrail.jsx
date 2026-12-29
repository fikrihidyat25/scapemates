import { useEffect, useRef } from 'react'

const lifetime = 520

export default function CursorTrail() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const hero = canvas.parentElement
    const context = canvas.getContext('2d')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const color = getComputedStyle(canvas).color
    const points = []
    let frame

    function resize() {
      const scale = Math.min(window.devicePixelRatio, 2)
      canvas.width = Math.round(canvas.clientWidth * scale)
      canvas.height = Math.round(canvas.clientHeight * scale)
      context.setTransform(scale, 0, 0, scale, 0, 0)
      context.strokeStyle = color
      context.lineCap = 'round'
      points.length = 0
    }

    function draw(now) {
      context.clearRect(0, 0, canvas.width, canvas.height)
      while (points.length && now - points[0].time >= lifetime) points.shift()

      for (let i = 1; i < points.length; i++) {
        const previous = points[i - 1]
        const point = points[i]
        const strength = Math.min(1, 1 - (now - point.time) / lifetime)
        context.globalAlpha = strength
        context.lineWidth = 2 + 1.5 * strength
        context.beginPath()
        context.moveTo(previous.x, previous.y)
        context.lineTo(point.x, point.y)
        context.stroke()
      }
      frame = points.length ? requestAnimationFrame(draw) : null
    }

    function follow(event) {
      if (event.pointerType === 'touch' || motion.matches) return
      const bounds = canvas.getBoundingClientRect()
      const time = performance.now()
      const previous = points.at(-1)
      if (previous && time - previous.time > 100) points.length = 0
      points.push({ x: event.clientX - bounds.left, y: event.clientY - bounds.top, time })
      if (!frame) frame = requestAnimationFrame(draw)
    }

    function resetTrail() {
      points.length = 0
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    hero.addEventListener('pointermove', follow)
    hero.addEventListener('pointerenter', resetTrail)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      hero.removeEventListener('pointermove', follow)
      hero.removeEventListener('pointerenter', resetTrail)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-1 size-full text-brand-orange motion-reduce:hidden"
    />
  )
}
