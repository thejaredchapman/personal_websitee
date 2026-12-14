import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

const call = async (handler, method = 'POST') => {
  const res = { statusCode: 200, end: vi.fn() }
  await handler({ method, headers: { 'x-forwarded-for': '203.0.113.9' }, body: { note: 'ignore me' } }, res)
  return res.statusCode
}

describe('lab alert', () => {
  let handler
  const send = vi.fn()

  beforeEach(async () => {
    vi.resetModules()
    send.mockReset().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', send)
    handler = (await import('../../../api/ping.js')).default
  })
  afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.useRealTimers() })

  it('stays silent until a topic is set', async () => {
    vi.stubEnv('NTFY_TOPIC', '')
    expect(await call(handler)).toBe(204)
    expect(send).not.toHaveBeenCalled()
  })

  it('rejects other methods and malformed topics', async () => {
    vi.stubEnv('NTFY_TOPIC', 'not/a/topic')
    expect(await call(handler, 'GET')).toBe(405)
    expect(await call(handler)).toBe(204)
    expect(send).not.toHaveBeenCalled()
  })

  it('sends one alert with nothing about the visitor, then waits', async () => {
    vi.useFakeTimers()
    vi.stubEnv('NTFY_TOPIC', 'test-topic')
    await call(handler)
    await call(handler)
    expect(send).toHaveBeenCalledTimes(1)
    const [url, options] = send.mock.calls[0]
    expect(url).toBe('https://ntfy.sh/test-topic')
    expect(JSON.stringify(options)).not.toMatch(/203\.0\.113\.9|ignore me/)
    vi.advanceTimersByTime(10 * 60 * 1000 + 1)
    await call(handler)
    expect(send).toHaveBeenCalledTimes(2)
  })

  it('never logs the topic when sending fails', async () => {
    vi.stubEnv('NTFY_TOPIC', 'secret-topic')
    send.mockRejectedValue(new Error('request to https://ntfy.sh/secret-topic failed'))
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(await call(handler)).toBe(204)
    expect(log.mock.calls.flat().join(' ')).not.toContain('secret-topic')
    log.mockRestore()
  })
})
