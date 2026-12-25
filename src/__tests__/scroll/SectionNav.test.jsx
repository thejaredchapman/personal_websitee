import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import SectionNav from '../../scroll/SectionNav'
import SettingsApp from '../../components/apps/SettingsApp'
import { ThemeProvider } from '../../context/ThemeContext'

const realMatchMedia = window.matchMedia
const asPhone = () => {
  window.matchMedia = vi.fn().mockImplementation((q) => ({
    matches: q.includes('max-width'), media: q, addEventListener: vi.fn(), removeEventListener: vi.fn(),
  }))
}
afterEach(() => { window.matchMedia = realMatchMedia })

describe('SectionNav', () => {
  it('shows the links directly on wide screens', () => {
    render(<SectionNav onOpenGame={() => {}} />)
    expect(screen.getByRole('link', { name: 'Proof' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Open menu' })).not.toBeInTheDocument()
  })

  it('tucks the links into a hamburger menu on phones', () => {
    asPhone()
    render(<SectionNav onOpenGame={() => {}} />)
    expect(screen.queryByRole('link', { name: 'Proof' })).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true')
    fireEvent.click(screen.getByRole('link', { name: 'Proof' }))
    expect(screen.queryByRole('link', { name: 'Proof' })).not.toBeInTheDocument()
  })

  it('closes on Escape', () => {
    asPhone()
    render(<SectionNav onOpenGame={() => {}} />)
    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(screen.queryByRole('link', { name: 'Proof' })).not.toBeInTheDocument()
  })
})

describe('Settings layout option', () => {
  it('offers the blueprint view as a link', () => {
    render(<ThemeProvider><SettingsApp /></ThemeProvider>)
    expect(screen.getByRole('link', { name: 'Switch to Blueprint view' })).toHaveAttribute('href', '/?view=blueprint')
  })
})
