'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Play, Pause, Square } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AudioPlayerProps {
  url: string
  duration?: number | null
}

export function AudioPlayer({ url, duration }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)

  function toggle() {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
    } else {
      audio.play()
    }
    setPlaying(!playing)
  }

  function stop() {
    const audio = audioRef.current
    if (!audio) return
    audio.pause()
    audio.currentTime = 0
    setPlaying(false)
    setProgress(0)
  }

  function onTimeUpdate() {
    const audio = audioRef.current
    if (!audio || !audio.duration) return
    setProgress((audio.currentTime / audio.duration) * 100)
  }

  function onEnded() {
    setPlaying(false)
    setProgress(0)
  }

  function formatTime(secs: number) {
    const m = Math.floor(secs / 60)
    const s = secs % 60
    return `${m}:${String(s).padStart(2, '0')}`
  }

  return (
    <div className="flex items-center gap-2">
      <audio
        ref={audioRef}
        src={url}
        onTimeUpdate={onTimeUpdate}
        onEnded={onEnded}
        preload="metadata"
      />
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7"
        onClick={toggle}
      >
        {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7"
        onClick={stop}
      >
        <Square className="w-3.5 h-3.5" />
      </Button>
      <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden min-w-16">
        <div
          className="h-full bg-gray-800 transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>
      {duration && (
        <span className="text-xs text-gray-500 tabular-nums">{formatTime(duration)}</span>
      )}
    </div>
  )
}
