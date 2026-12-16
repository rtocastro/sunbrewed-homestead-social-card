import test from 'node:test'
import assert from 'node:assert/strict'
import { clampPosition, skyColors, initialPosition } from '../src/sun.js'
import { links } from '../src/links.js'

test('sun position stays inside the intended movement bounds', () => {
  assert.deepEqual(clampPosition(-10, 100), { x: 15, y: 58 })
  assert.deepEqual(clampPosition(100, -10), { x: 85, y: 27 })
  assert.deepEqual(clampPosition(60, 31), initialPosition)
})
test('high sun creates daylight', () => {
  assert.deepEqual(skyColors({ x: 50, y: 27 }), { sunrise: 0, sunset: 0 })
})
test('low sun on the left creates sunrise', () => {
  assert.deepEqual(skyColors({ x: 15, y: 58 }), { sunrise: 1, sunset: 0 })
})
test('low sun on the right creates sunset', () => {
  assert.deepEqual(skyColors({ x: 85, y: 58 }), { sunrise: 0, sunset: 1 })
})
test('all six approved links are unique HTTPS destinations', () => {
  assert.equal(links.length, 6)
  assert.equal(new Set(links.map(link => link.id)).size, 6)
  assert.ok(links.every(link => link.href.startsWith('https://')))
})
