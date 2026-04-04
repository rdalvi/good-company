export const dynamic = 'force-dynamic'

import { createSupabaseServiceClient } from '@/lib/supabase/server'
import { Card } from '@/components/ui/card'
import { DemoCallDialog } from '@/components/companions/demo-call-dialog'
import { formatScheduleSummary } from '@/lib/scheduler'
import type { Companion } from '@/types/companion'
import Link from 'next/link'
import { Plus, ChevronRight, Calendar } from 'lucide-react'

export default async function CompanionsPage() {
  const supabase = createSupabaseServiceClient()
  const { data: companions } = await supabase
    .from('companions')
    .select('*, schedule:schedules(*)')
    .order('created_at', { ascending: false })

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[#8B6E4E] text-xs font-medium tracking-widest uppercase mb-1">Manage</p>
          <h1 className="text-2xl font-bold text-[#1C2B26] tracking-tight">Companions</h1>
        </div>
        <Link
          href="/dashboard/companions/new"
          className="flex items-center gap-2 bg-[#2C4A3E] hover:bg-[#1C3530] text-[#E8D5B0] text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Companion
        </Link>
      </div>

      {!companions || companions.length === 0 ? (
        <div className="bg-[#FDFCF9] border border-[#E8E2D9] rounded-2xl p-12 text-center">
          <div className="text-4xl mb-3">🤗</div>
          <div className="text-sm font-semibold text-[#1C2B26] mb-1">No companions yet</div>
          <div className="text-sm text-[#6B7B74] mb-5">
            Create your first AI companion to start making check-in calls.
          </div>
          <Link
            href="/dashboard/companions/new"
            className="inline-flex items-center gap-2 bg-[#2C4A3E] hover:bg-[#1C3530] text-[#E8D5B0] text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
          >
            Create Your First Companion
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {(companions as Companion[]).map(companion => {
            const scheduleArr = Array.isArray(companion.schedule) ? companion.schedule : companion.schedule ? [companion.schedule] : []
            const schedule = scheduleArr[0] ?? null
            return (
              <div key={companion.id} className="bg-[#FDFCF9] border border-[#E8E2D9] rounded-2xl p-5">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#2C4A3E] to-[#4A7A6A] flex items-center justify-center text-lg font-semibold text-[#E8D5B0] flex-shrink-0">
                    {companion.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#1C2B26]">{companion.name}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        companion.status === 'active'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-[#E8E2D9] text-[#6B7B74]'
                      }`}>
                        {companion.status}
                      </span>
                    </div>
                    <div className="text-sm text-[#4A5C55] mt-0.5">
                      Calling {companion.recipient_name} · {companion.phone_number ?? 'No number yet'}
                    </div>
                    {schedule && (
                      <div className="flex items-center gap-1 text-xs text-[#6B7B74] mt-1">
                        <Calendar className="w-3 h-3" />
                        {formatScheduleSummary(schedule)}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <DemoCallDialog companionId={companion.id} companionName={companion.name} />
                    <Link
                      href={`/dashboard/companions/${companion.id}`}
                      className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#E8E2D9] transition-colors text-[#6B7B74] hover:text-[#1C2B26]"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
