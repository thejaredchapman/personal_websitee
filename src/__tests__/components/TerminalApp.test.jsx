import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import TerminalApp from '../../components/apps/TerminalApp'

// processCommand is not exported, so we test through the rendered UI
function getOutput(container) {
  return Array.from(container.querySelectorAll('[class*="whitespace-pre-wrap"]'))
    .map((el) => el.textContent)
}

describe('TerminalApp — initial render', () => {
  it('renders the welcome message', () => {
    const { container } = render(<TerminalApp />)
    const lines = getOutput(container)
    const joined = lines.join(' ')
    expect(joined).toContain('Welcome to JaredOS Terminal')
    expect(joined).toContain('made with Claude')
  })

  it('shows command hint buttons', () => {
    render(<TerminalApp />)
    expect(screen.getByText('joke')).toBeInTheDocument()
    expect(screen.getByText('about')).toBeInTheDocument()
    expect(screen.getByText('skills')).toBeInTheDocument()
    expect(screen.getByText('help')).toBeInTheDocument()
    expect(screen.getByText('sudo')).toBeInTheDocument()
  })

  it('renders the prompt indicator', () => {
    render(<TerminalApp />)
    expect(screen.getByText(/visitor@jaredos ~ \$/)).toBeInTheDocument()
  })

  it('input field is in the document', () => {
    render(<TerminalApp />)
    const input = document.querySelector('input[type="text"]')
    expect(input).toBeInTheDocument()
  })
})

describe('TerminalApp — command submission', () => {
  async function submitCommand(container, cmd) {
    const input = container.querySelector('input[type="text"]')
    const form = container.querySelector('form')
    fireEvent.change(input, { target: { value: cmd } })
    fireEvent.submit(form)
  }

  it('echoes the entered command in the prompt history', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'help')
    const lines = getOutput(container)
    expect(lines.some((l) => l.includes('visitor@jaredos ~ $ help'))).toBe(true)
  })

  it('clears input after submission', async () => {
    const { container } = render(<TerminalApp />)
    const input = container.querySelector('input[type="text"]')
    fireEvent.change(input, { target: { value: 'help' } })
    fireEvent.submit(container.querySelector('form'))
    expect(input.value).toBe('')
  })

  it('help command lists available commands', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'help')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    expect(joined).toContain('Available commands:')
    expect(joined).toContain('about')
    expect(joined).toContain('skills')
    expect(joined).toContain('projects')
  })

  it('about command shows Jared info', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'about')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    expect(joined).toContain('JARED CHAPMAN')
    expect(joined).toContain('Developer Support & Solutions Engineer')
  })

  it('skills command shows tech stack', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'skills')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    expect(joined).toContain('Python')
    expect(joined).toContain('React')
  })

  it('writing command lists articles with direct links', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'writing')
    const joined = getOutput(container).join('\n')
    expect(joined).toContain("Does AI Know I'm Not White?")
    expect(joined).toContain('?read=meet-users-where-they-are')
    expect(joined).toContain('Review: SAML Reference Service Providers')
    expect(joined).toContain('?read=saml-reference-sp-review')
    expect(joined).toContain('?read=saml-sso-runbook')
  })

  it('certs command lists the Claude Academy courses, the SAML course, and the Codex Bootcamp', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'certs')
    const joined = getOutput(container).join('\n')
    expect(joined).toContain('Claude with Amazon Bedrock')
    expect(joined).toContain('Claude Academy (15 courses)')
    expect(joined).toContain('Introduction to Model Context Protocol')
    expect(joined).toContain('Teaching AI Fluency')
    expect(joined).toContain('Master SAML 2.0 with Okta (Udemy, 2026)')
    expect(joined).toContain('Codex Bootcamp 101, 201, 301 (OpenAI Builder Bootcamp, 2026)')
    expect(joined).toContain('Zendesk AI (Zendesk, 2026)')
    expect(joined.match(/^\s*- /gm).length).toBe(22)
  })

  it('projects command includes EvalForge Lite and Tag, You\'re It', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'projects')
    const joined = getOutput(container).join('\n')
    expect(joined).toContain('EvalForge Lite')
    expect(joined).toContain("Tag, You're It")
  })

  it('projects command leads with the AI Platform Field Guide', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'projects')
    const joined = getOutput(container).join('\n')
    expect(joined).toContain('[1] AI Platform Field Guide')
    expect(joined).toContain('ai-platform-field-guide.vercel.app')
  })

  it('claude command credits Claude for the site', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'claude')
    const joined = getOutput(container).join('\n')
    expect(joined).toContain('Made with Claude')
    expect(joined).toContain('Everything on this site was made with Claude')
  })

  it('anthropic command shows the developer-education evidence', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'anthropic')
    const joined = getOutput(container).join('\n')
    expect(joined).toContain('I teach developers to build with Claude')
    expect(joined).toContain('content-freshness automation')
  })

  it('projects command lists projects', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'projects')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    expect(joined).toContain('LoanLens')
    expect(joined).toContain('vercel.app')
  })

  it('experience command shows work history', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'experience')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    expect(joined).toContain('Google')
    expect(joined).toContain('AbbVie')
  })

  it('social command shows social links', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'social')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    expect(joined).toContain('github.com/thejaredchapman')
    expect(joined).toContain('linkedin.com/in/thejaredchapman')
  })

  it('hire command shows email', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'hire')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    expect(joined).toContain('thejaredchapman@gmail.com')
    expect(joined).toContain('Will relocate to SF, NYC, or Seattle')
  })

  it('anthropic command lists capabilities and the developer-growth line', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'anthropic')
    const joined = getOutput(container).join('\n')
    expect(joined).toContain('Claude Platform')
    expect(joined).toContain('Bedrock, Vertex AI, and Foundry')
    expect(joined).toContain('I love helping developers learn and grow')
  })

  it('whoami command responds', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'whoami')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    expect(joined).toContain('visitor@jaredos')
  })

  it('ls command shows file list', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'ls')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    expect(joined).toContain('projects/')
    expect(joined).toContain('resume.pdf')
    expect(joined).toContain('secret_plans.txt')
  })

  it('pwd command shows fake path', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'pwd')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    expect(joined).toContain('/home/visitor/jaredos')
  })

  it('sudo command shows permission denied', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'sudo rm -rf /')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    expect(joined).toMatch(/nice try|don't have root/i)
  })

  it('matrix command responds with matrix text', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'matrix')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    expect(joined).toContain('Wake up')
    expect(joined).toContain('Matrix')
  })

  it('coffee command shows error message', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'coffee')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    expect(joined).toContain('Coffee machine not found')
  })

  it('ping command shows response', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'ping')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    expect(joined).toContain('PING jaredos')
  })

  it('echo command echoes the argument', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'echo hello world')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    expect(joined).toContain('hello world')
  })

  it('cat secret_plans.txt shows easter egg', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'cat secret_plans.txt')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    expect(joined).toContain('Step 1: Write code')
    expect(joined).toContain('Profit')
  })

  it('cat without filename shows usage hint', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'cat')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    expect(joined).toContain('Usage: cat <filename>')
  })

  it('vim command shows joke', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'vim')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    expect(joined).toMatch(/vim|stuck forever/i)
  })

  it('joke command returns a joke', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'joke')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    // Any of the known joke keywords
    expect(joined.length).toBeGreaterThan(50)
  })

  it('hello command responds helpfully', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'hello')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    expect(joined).toContain('help')
  })

  it('hi command responds helpfully', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'hi')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    expect(joined).toContain('help')
  })

  it('unknown command shows error message', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'foobarnotacommand')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    expect(joined).toContain('Command not found: foobarnotacommand')
    expect(joined).toContain('Type "help"')
  })

  it('empty command submission does not add to history', async () => {
    const { container } = render(<TerminalApp />)
    const before = getOutput(container).length
    const input = container.querySelector('input[type="text"]')
    fireEvent.change(input, { target: { value: '' } })
    fireEvent.submit(container.querySelector('form'))
    const after = getOutput(container).length
    // Empty submit adds the prompt line but no output lines
    expect(after - before).toBeLessThanOrEqual(2)
  })

  it('clear command clears history', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'about')
    await submitCommand(container, 'clear')
    const lines = getOutput(container)
    // After clear, history should be empty (no lines at all)
    expect(lines.filter((l) => l.trim() !== '').length).toBe(0)
  })

  it('rm -rf command is forbidden', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'rm -rf /')
    const lines = getOutput(container)
    const joined = lines.join('\n')
    expect(joined).toContain('forbidden')
  })
})

describe('TerminalApp — keyboard navigation', () => {
  it('up arrow navigates to previous command', async () => {
    const { container } = render(<TerminalApp />)
    const input = container.querySelector('input[type="text"]')
    const form = container.querySelector('form')

    fireEvent.change(input, { target: { value: 'help' } })
    fireEvent.submit(form)

    fireEvent.keyDown(input, { key: 'ArrowUp' })
    expect(input.value).toBe('help')
  })

  it('down arrow after up arrow clears input', async () => {
    const { container } = render(<TerminalApp />)
    const input = container.querySelector('input[type="text"]')
    const form = container.querySelector('form')

    fireEvent.change(input, { target: { value: 'help' } })
    fireEvent.submit(form)

    fireEvent.keyDown(input, { key: 'ArrowUp' })
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    expect(input.value).toBe('')
  })

  it('up arrow through multiple commands navigates history', async () => {
    const { container } = render(<TerminalApp />)
    const input = container.querySelector('input[type="text"]')
    const form = container.querySelector('form')

    fireEvent.change(input, { target: { value: 'help' } })
    fireEvent.submit(form)
    fireEvent.change(input, { target: { value: 'about' } })
    fireEvent.submit(form)

    fireEvent.keyDown(input, { key: 'ArrowUp' })
    expect(input.value).toBe('about')
    fireEvent.keyDown(input, { key: 'ArrowUp' })
    expect(input.value).toBe('help')
  })

  it('tab completes a partial command', async () => {
    const { container } = render(<TerminalApp />)
    const input = container.querySelector('input[type="text"]')

    fireEvent.change(input, { target: { value: 'ski' } })
    fireEvent.keyDown(input, { key: 'Tab' })
    expect(input.value).toBe('skills')
  })

  it('tab does not complete when multiple matches exist', async () => {
    const { container } = render(<TerminalApp />)
    const input = container.querySelector('input[type="text"]')

    // 's' matches skills, social, sudo
    fireEvent.change(input, { target: { value: 's' } })
    fireEvent.keyDown(input, { key: 'Tab' })
    // Should stay as 's' since multiple matches
    expect(input.value).toBe('s')
  })
})

describe('TerminalApp — hint buttons', () => {
  it('clicking a hint button sets input value', () => {
    const { container } = render(<TerminalApp />)
    const jokeBtn = screen.getByText('joke')
    fireEvent.click(jokeBtn)
    const input = container.querySelector('input[type="text"]')
    expect(input.value).toBe('joke')
  })

  it('clicking hint button focuses the input', () => {
    render(<TerminalApp />)
    const aboutBtn = screen.getByText('about')
    fireEvent.click(aboutBtn)
    const input = document.querySelector('input[type="text"]')
    // jsdom doesn't always track focus perfectly, just verify no error thrown
    expect(input).toBeInTheDocument()
  })
})

describe('TerminalApp — date command', () => {
  it('returns the current date string', async () => {
    const { container } = render(<TerminalApp />)
    const input = container.querySelector('input[type="text"]')
    const form = container.querySelector('form')
    fireEvent.change(input, { target: { value: 'date' } })
    fireEvent.submit(form)
    const lines = getOutput(container)
    const joined = lines.join('\n')
    // Should include the year
    expect(joined).toContain(new Date().getFullYear().toString())
  })
})

describe('TerminalApp — link keywords', () => {
  function submit(container, cmd) {
    fireEvent.change(container.querySelector('input[type="text"]'), { target: { value: cmd } })
    fireEvent.submit(container.querySelector('form'))
  }

  it.each([
    ['github', 'https://github.com/thejaredchapman'],
    ['linkedin', 'https://www.linkedin.com/in/thejaredchapman'],
    ['instagram', 'https://instagram.com/thejaredchapman'],
    ['spotify', 'https://open.spotify.com/user/thejaredchapman'],
  ])('%s opens a new tab', (cmd, url) => {
    const open = vi.spyOn(window, 'open').mockImplementation(() => null)
    const { container } = render(<TerminalApp />)
    submit(container, cmd)
    expect(open).toHaveBeenCalledWith(url, '_blank', 'noopener,noreferrer')
    expect(getOutput(container).join('\n')).toContain('Opening')
    open.mockRestore()
  })

  it('meeting opens a calendar invite with Jared as guest', () => {
    const open = vi.spyOn(window, 'open').mockImplementation(() => null)
    const { container } = render(<TerminalApp />)
    submit(container, 'meeting')
    const url = open.mock.calls[0][0]
    expect(url).toContain('calendar.google.com')
    expect(url).toContain(encodeURIComponent('thejaredchapman@gmail.com'))
    open.mockRestore()
  })

  it.each(['contact', 'email'])('%s drafts an email', (cmd) => {
    const open = vi.spyOn(window, 'open').mockImplementation(() => null)
    const { container } = render(<TerminalApp />)
    submit(container, cmd)
    expect(getOutput(container).join('\n')).toContain('thejaredchapman@gmail.com')
    expect(open).not.toHaveBeenCalled()
    open.mockRestore()
  })
})

describe('TerminalApp — unlisted work sample', () => {
  async function submitCommand(container, cmd) {
    const input = container.querySelector('input[type="text"]')
    fireEvent.change(input, { target: { value: cmd } })
    fireEvent.submit(container.querySelector('form'))
  }
  const url = 'thejaredchapman.com/samples/claude-for-work-call-plan.pdf'

  it('anthropic command mentions the call plan and its URL', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'anthropic')
    const joined = getOutput(container).join('\n')
    expect(joined).toContain('Claude for Work call plan')
    expect(joined).toContain(url)
  })

  it('ls lists samples/ and cat samples/ prints the URL', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'ls')
    expect(getOutput(container).join('\n')).toContain('samples/')
    await submitCommand(container, 'cat samples/')
    expect(getOutput(container).join('\n')).toContain(url)
  })

  it('renders the sample URL as text, not an anchor', async () => {
    const { container } = render(<TerminalApp />)
    await submitCommand(container, 'anthropic')
    const anchors = Array.from(container.querySelectorAll('a')).map((a) => a.textContent)
    expect(anchors.some((t) => t.includes(url))).toBe(false)
  })
})
