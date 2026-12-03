import { useState } from 'react'

/**
 * Card wrapper that renders a subtle cursor-tracking radial spotlight on hover.
 */
function SpotlightCard({
  as: Component = 'div',
  className = '',
  glowColor = 'rgba(0, 212, 255, 0.09)',
  children,
  ...props
}) {
  const [coords, setCoords] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    setCoords({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    })
  }

  return (
    <Component
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative overflow-hidden ${className}`}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, ${glowColor}, transparent 70%)`,
        }}
      />
      {children}
    </Component>
  )
}

export default SpotlightCard
