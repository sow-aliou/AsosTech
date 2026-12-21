import { useEffect, useRef, useState } from 'react'

export default function TiltCard({ as: Element = 'article', className = '', children, ...props }) {
  const cardRef = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateSupport = () => {
      const supported = hoverQuery.matches && !motionQuery.matches
      setEnabled(supported)
      if (!supported) resetPointer()
    }

    updateSupport()
    hoverQuery.addEventListener('change', updateSupport)
    motionQuery.addEventListener('change', updateSupport)

    return () => {
      hoverQuery.removeEventListener('change', updateSupport)
      motionQuery.removeEventListener('change', updateSupport)
    }
  }, [])

  function handlePointerMove(event) {
    if (!enabled || event.pointerType === 'touch') return

    const card = cardRef.current
    if (!card) return
    const bounds = card.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height

    card.style.setProperty('--tilt-x', `${(0.5 - y) * 7}deg`)
    card.style.setProperty('--tilt-y', `${(x - 0.5) * 7}deg`)
    card.style.setProperty('--pointer-x', `${x * 100}%`)
    card.style.setProperty('--pointer-y', `${y * 100}%`)
  }

  function resetPointer() {
    const card = cardRef.current
    if (!card) return
    card.style.setProperty('--tilt-x', '0deg')
    card.style.setProperty('--tilt-y', '0deg')
    card.style.setProperty('--pointer-x', '50%')
    card.style.setProperty('--pointer-y', '50%')
  }

  return (
    <Element
      {...props}
      ref={cardRef}
      className={`tilt-card ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      {children}
    </Element>
  )
}
