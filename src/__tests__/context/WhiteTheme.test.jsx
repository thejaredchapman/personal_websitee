import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { ThemeProvider } from '../../context/ThemeContext'
import OsThemePicker from '../../components/OsThemePicker'

describe('White theme', () => {
  beforeEach(() => localStorage.clear())

  it('stays light and keeps the saved dark choice for other themes', () => {
    localStorage.setItem('theme-preference', 'dark')
    render(<ThemeProvider><OsThemePicker /></ThemeProvider>)
    fireEvent.click(screen.getByRole('button', { name: /White/ }))
    expect(document.documentElement).toHaveAttribute('data-theme', 'light')
    expect(screen.getByRole('button', { name: 'dark' })).toBeDisabled()
    fireEvent.click(screen.getByRole('button', { name: /Ubuntu/ }))
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
  })
})
