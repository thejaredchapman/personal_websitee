import handler from '../../../api/chat'
import { DEFAULT_MODEL } from '../../../api/_lib/anthropic'

// A stand-in for the SDK: no key, network or cost.
const { create, keys } = vi.hoisted(() => ({ create: vi.fn(), keys: [] }))
vi.mock('@anthropic-ai/sdk', () => ({
  default: class {
    constructor({ apiKey }) {
      keys.push(apiKey)
      this.messages = { create }
    }
  },
}))

let caller = 0

// Each request gets its own IP, so the rate limiter does not carry between tests.
async function ask() {
  caller += 1
  const res = {
    body: '',
    headersSent: false,
    status(code) { this.code = code; return this },
    json(data) { this.data = data; return this },
    writeHead(code) { this.code = code; this.headersSent = true },
    write(chunk) { this.body += chunk },
    end() {},
  }
  await handler({
    method: 'POST',
    headers: { 'x-forwarded-for': `10.0.0.${caller}` },
    body: { messages: [{ role: 'user', content: 'Who is Jared?' }] },
  }, res)
  return res
}

beforeEach(() => {
  create.mockReset()
  keys.length = 0
  vi.stubEnv('ANTHROPIC_API_KEY', 'test-key')
  vi.stubEnv('ANTHROPIC_MODEL', '')
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.restoreAllMocks()
})

describe('api/chat', () => {
  it('streams the reply using the key and default model', async () => {
    create.mockResolvedValue([{ type: 'content_block_delta', delta: { text: 'Hi' } }])
    const res = await ask()
    expect(res.code).toBe(200)
    expect(res.body).toContain('"text":"Hi"')
    expect(res.body).toContain('data: [DONE]')
    expect(keys).toEqual(['test-key'])
    expect(create.mock.calls[0][0].model).toBe(DEFAULT_MODEL)
  })

  it('lets ANTHROPIC_MODEL change the model', async () => {
    vi.stubEnv('ANTHROPIC_MODEL', 'another-model')
    create.mockResolvedValue([])
    await ask()
    expect(create.mock.calls[0][0].model).toBe('another-model')
  })

  it('answers with a generic error when the key is missing', async () => {
    vi.stubEnv('ANTHROPIC_API_KEY', '')
    const res = await ask()
    expect(res.code).toBe(500)
    expect(res.data.error).not.toMatch(/key/i)
    expect(create).not.toHaveBeenCalled()
  })

  it('logs API errors without showing them to the visitor', async () => {
    create.mockRejectedValue(new Error('invalid x-api-key'))
    const res = await ask()
    expect(res.code).toBe(500)
    expect(res.data.error).not.toContain('invalid x-api-key')
    expect(console.error).toHaveBeenCalledWith('Chat API error:', 'invalid x-api-key')
  })
})
