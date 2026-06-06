'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { getSession } from '@/lib/session'

export default function Index() {
  const router = useRouter()
  useEffect(() => {
    router.replace(getSession() ? '/dashboard' : '/login')
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center text-muted">
      Loading CSV Analyst…
    </div>
  )
}
