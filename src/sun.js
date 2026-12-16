export const initialPosition = { x: 60, y: 31 }

const clamp = (n, min, max) => Math.max(min, Math.min(max, n))

export function clampPosition(x, y) {
  return { x: clamp(x, 15, 85), y: clamp(y, 27, 58) }
}

export function skyColors({ x, y }) {
  const warmth = clamp((y - 27) / 31, 0, 1)
  const east = clamp((x - 25) / 50, 0, 1)
  return { sunrise: warmth * (1 - east), sunset: warmth * east }
}
