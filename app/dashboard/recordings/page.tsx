export const dynamic = 'force-dynamic'

import { createSupabaseServiceClient } from '@/lib/supabase/server'
import { AudioPlayer } from '@/components/recordings/audio-player'
import type { CallLog } from '@/types/companion'

export default async function RecordingsPage() {
  const supabase = createSupabaseServiceClient()
  const { data } = await supabase
    .from('call_logs')
    .select('*, companion:companions(id, name, recipient_name)')
    .not('recording_url', 'is', null)
    .order('created_at', { ascending: false })
    .limit(100)

  const recordings = (data ?? []) as (CallLog & { companion: { id: string; name: string; recipient_name: string } | null })[]

  function formatDuration(secs: number | null) {
    if (!secs) return ''
    const m = Math.floor(secs / 60)
    const s = secs % 60
    return `${m}m ${s}s`
  }

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <div>
        <p className="text-[#8B6E4E] text-xs font-medium tracking-widest uppercase mb-1">Call history</p>
        <h1 className="text-2xl font-bold text-[#1C2B26] tracking-tight">Recordings</h1>
      </div>

      {recordings.length === 0 ? (
        <div className="bg-[#FDFCF9] border border-[#E8E2D9] rounded-2xl p-12 text-center">
          <div className="text-4xl mb-3">🎙️</div>
          <div className="text-sm font-semibold text-[#1C2B26] mb-1">No recordings yet</div>
          <div className="text-sm text-[#6B7B74]">Recordings will appear here after completed calls.</div>
        </div>
      ) : (
        <div className="bg-[#FDFCF9] border border-[#E8E2D9] rounded-2xl overflow-hidden">
          <div className="divide-y divide-[#E8E2D9]">
            {recordings.map(rec => (
              <div key={rec.id} className="px-6 py-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-[#1C2B26]">
                      {rec.companion?.name ?? 'Unknown'} → {rec.companion?.recipient_name ?? '—'}
                    </div>
                    <div className="text-xs text-[#6B7B74] mt-0.5">
                      {new Date(rec.created_at).toLocaleDateString('en-US', {
                        weekday: 'long', month: 'long', day: 'numeric',
                        hour: '2-digit', minute: '2-digit'
                      })}
                      {rec.duration_seconds && ` · ${formatDuration(rec.duration_seconds)}`}
                    </div>
                  </div>
                </div>
                <AudioPlayer url={rec.recording_url!} duration={rec.duration_seconds} />
                {rec.transcript && (
                  <details className="text-xs text-[#4A5C55]">
                    <summary className="cursor-pointer text-[#6B7B74] hover:text-[#1C2B26] transition-colors">
                      View transcript
                    </summary>
                    <div className="mt-2 p-4 bg-[#F5F1EB] border border-[#E8E2D9] rounded-xl whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto">
                      {rec.transcript}
                    </div>
                  </details>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
