// The one place this site sets up Anthropic. Server code only: never import it
// from src/, or the key setup ends up in the visitor's bundle.
// Folders starting with "_" inside api/ are not served as endpoints by Vercel.
import Anthropic from '@anthropic-ai/sdk'

export const DEFAULT_MODEL = 'claude-haiku-4-5-20251001'

// Read on each call, so a changed setting is picked up without editing code.
export const getModel = () => process.env.ANTHROPIC_MODEL || DEFAULT_MODEL

// Returns null when no key is set, so each endpoint can answer in its own way.
export function getClient() {
  const apiKey = process.env.ANTHROPIC_API_KEY
  return apiKey ? new Anthropic({ apiKey }) : null
}
