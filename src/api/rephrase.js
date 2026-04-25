/**
 * 调用后端的 /api/rephrase。开发时经 Vite 代理到本机 server；线上需配置 VITE_API_BASE 或同域反代。
 */
const API_BASE = (import.meta.env.VITE_API_BASE ?? '').replace(/\/$/, '')

export async function postRephrase(text, background = '') {
  const url = `${API_BASE}/api/rephrase`
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text: String(text ?? '').trim(),
      background: String(background ?? '').trim(),
    }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const msg = data.message || data.error || res.statusText || 'Request failed'
    throw new Error(msg)
  }
  return data
}
