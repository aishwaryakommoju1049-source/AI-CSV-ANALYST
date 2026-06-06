'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Sidebar from '@/components/Sidebar'
import { getSession } from '@/lib/session'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!getSession()) router.replace('/login')
    else setReady(true)
  }, [router])

  if (!ready) {
    return <div className="min-h-screen flex items-center justify-center text-muted">Loading workspace…</div>
  }

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 min-w-0 h-screen overflow-y-auto scroll-thin p-6 md:p-10">{children}</main>
    </div>
  )
}
