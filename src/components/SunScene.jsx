import { useCallback, useEffect, useRef, useState } from 'react'
import { clampPosition, initialPosition, skyColors } from '../sun.js'

const keyboardSteps = {
  ArrowLeft: [-9, 0],
  ArrowRight: [9, 0],
  ArrowUp: [0, -7],
  ArrowDown: [0, 7],
}

export default function SunScene() {
  const sceneRef = useRef(null)
  const [position, setPosition] = useState(initialPosition)
  const { x, y } = position
  const { sunrise, sunset } = skyColors(position)

  const trackPointer = useCallback((event) => {
    const bounds = sceneRef.current?.getBoundingClientRect()
    if (!bounds?.width || !bounds.height) return
    setPosition(clampPosition(
      (event.clientX - bounds.left) / bounds.width * 100,
      (event.clientY - bounds.top) / bounds.height * 100,
    ))
  }, [])

  useEffect(() => {
    function handleMouseMove(event) {
      if (event.pointerType === 'mouse') trackPointer(event)
    }
    document.addEventListener('pointermove', handleMouseMove, { passive: true })
    return () => document.removeEventListener('pointermove', handleMouseMove)
  }, [trackPointer])

  function handleKeyboard(event) {
    const step = keyboardSteps[event.key]
    if (step) {
      event.preventDefault()
      setPosition((current) => clampPosition(current.x + step[0], current.y + step[1]))
    } else if (event.key === 'Home') {
      event.preventDefault()
      setPosition(initialPosition)
    }
  }

  return (
    <div
      className="scene"
      ref={sceneRef}
      tabIndex={0}
      role="img"
      aria-label="Interactive landscape. Move your pointer or tap to move the sun and change the sky from daylight to sunrise or sunset. Use arrow keys when focused; Home resets."
      onPointerDown={trackPointer}
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse' && event.buttons) trackPointer(event)
      }}
      onKeyDown={handleKeyboard}
      style={{ '--sunrise': sunrise, '--sunset': sunset }}
    >
      <div className="sky" />
      <div className="cloud" />
      <div className="cloud two" />

      <div
        className="sun"
        style={{
          '--sx': `${x}%`,
          '--sy': `${y}%`,
          '--eye-x': `${(x - 50) / 12}px`,
          '--eye-y': `${(y - 40) / 9}px`,
        }}
      >
        <div className="rays" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <span className="ray" style={{ '--i': i }} key={i} />
          ))}
        </div>
        <div className="sun-disc" />
        <div className="face">
          <span className="eye" />
          <span className="eye right" />
          <span className="smile" />
        </div>
      </div>

      <div className="hill back" />
      <div className="hill front" />
      <div className="ground" />
      <span className="scene-hint">Follow the sunshine ☀</span>
      <span smallclassName="scene-caption" aria-setsize={48}>Move the sun to change the sky.</span>
    </div>
  )
}
