export const dynamic = 'force-dynamic'

import { createSupabaseServiceClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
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
          <h1 className="text-2xl font-semibold text-gray-900">Companions</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your AI voice companions</p>
        </div>
        <Link href="/dashboard/companions/new">
          <Button className="gap-1.5">
            <Plus className="w-4 h-4" />
            New Companion
          </Button>
        </Link>
      </div>

      {!companions || companions.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="text-4xl mb-3">🤗</div>
          <div className="text-sm font-medium text-gray-900 mb-1">No companions yet</div>
          <div className="text-sm text-gray-500 mb-4">
            Create your first AI companion to start making check-in calls.
          </div>
          <Link href="/dashboard/companions/new">
            <Button>Create Your First Companion</Button>
          </Link>
        </Card>
      ) : (
        <div className="space-y-3">
          {(companions as Companion[]).map(companion => {
            const scheduleArr = Array.isArray(companion.schedule) ? companion.schedule : companion.schedule ? [companion.schedule] : []
            const schedule = scheduleArr[0] ?? null
            return (
              <Card key={companion.id} className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-100 to-orange-100 flex items-center justify-center text-lg font-medium text-rose-700">
                    {companion.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">{companion.name}</span>
                      <Badge variant={companion.status === 'active' ? 'default' : 'secondary'} className="text-xs">
                        {companion.status}
                      </Badge>
                    </div>
                    <div className="text-sm text-gray-500 mt-0.5">
                      Calling {companion.recipient_name} · {companion.phone_number ?? 'No number yet'}
                    </div>
                    {schedule && (
                      <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                        <Calendar className="w-3 h-3" />
                        {formatScheduleSummary(schedule)}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <DemoCallDialog companionId={companion.id} companionName={companion.name} />
                    <Link href={`/dashboard/companions/${companion.id}`}>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
