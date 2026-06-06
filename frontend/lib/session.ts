'use client'

export type Session = {
  name: string
  company: string
  role: string
  email: string
}

const KEY = 'aica.session'

export function saveSession(s: Session) {
  if (typeof window !== 'undefined') localStorage.setItem(KEY, JSON.stringify(s))
}

export function getSession(): Session | null {
  if (typeof window === 'undefined') return null
  const raw = localStorage.getItem(KEY)
  return raw ? (JSON.parse(raw) as Session) : null
}

export function clearSession() {
  if (typeof window !== 'undefined') localStorage.removeItem(KEY)
}
