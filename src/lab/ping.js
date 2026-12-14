let told = false

// One quiet request per page load. The lab opens the same whether or not it works.
export function tellOwner() {
  if (told) return
  told = true
  Promise.resolve().then(() => fetch('/api/ping', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' })).catch(() => {})
}
