import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ThemeProvider } from '../../context/ThemeContext'
import { WindowProvider } from '../../context/WindowContext'
import MenuBar from '../../components/MenuBar'

const setup = () => render(<ThemeProvider><WindowProvider><MenuBar /></WindowProvider></ThemeProvider>)
const toggle = () => screen.queryByRole('button', { name: /Switch to (dark|light) mode/ })

describe('MenuBar light/dark button', () => {
  beforeEach(() => localStorage.clear())

  it('is hidden on the default White theme', () => {
    setup()
    expect(toggle()).not.toBeInTheDocument()
  })

  it('is shown on a theme with a dark mode', () => {
    localStorage.setItem('os-theme', 'xp')
    setup()
    expect(toggle()).toBeInTheDocument()
  })
})
