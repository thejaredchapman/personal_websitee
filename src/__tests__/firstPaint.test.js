import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

// Runs index.html's inline scripts, which set the look before the app loads.
const html = readFileSync(resolve(__dirname, '../../index.html'), 'utf8')
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1])
const realMatchMedia = window.matchMedia
const paint = () => scripts.forEach((code) => new Function(code)())
const root = document.documentElement

describe('first paint with a dark system', () => {
  beforeEach(() => {
    localStorage.clear()
    window.matchMedia = vi.fn().mockReturnValue({ matches: true })
  })
  afterEach(() => { window.matchMedia = realMatchMedia })

  it('is light for a new visitor, who gets White', () => {
    paint()
    expect(root.getAttribute('data-os')).toBe('white')
    expect(root.getAttribute('data-theme')).toBe('light')
  })

  it('still follows dark mode for other themes', () => {
    localStorage.setItem('os-theme', 'ubuntu')
    paint()
    expect(root.getAttribute('data-theme')).toBe('dark')
  })
})
