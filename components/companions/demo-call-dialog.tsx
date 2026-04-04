'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { PhoneCall, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

interface DemoCallDialogProps {
  companionId: string
  companionName: string
}

export function DemoCallDialog({ companionId, companionName }: DemoCallDialogProps) {
  const [open, setOpen] = useState(false)
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleCall() {
    if (!phone) return
    setLoading(true)
    try {
      const res = await fetch(`/api/companions/${companionId}/demo`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone_number: phone }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to start demo call')
      toast.success(`Demo call initiated! ${companionName} will call you shortly.`)
      setOpen(false)
      setPhone('')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to start call')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <button
          className="flex items-center gap-1.5 border border-[#E8E2D9] bg-[#FDFCF9] hover:bg-[#E8E2D9] text-[#4A5C55] hover:text-[#1C2B26] text-xs font-medium px-3 py-1.5 rounded-full transition-colors"
          onClick={() => setOpen(true)}
        >
          <PhoneCall className="w-3 h-3" />
          Demo Call
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Demo Call with {companionName}</DialogTitle>
          <DialogDescription>
            Enter your phone number to receive a demo call from {companionName}.
            The call will start within a few seconds.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2 py-2">
          <Label htmlFor="demo-phone">Your phone number</Label>
          <Input
            id="demo-phone"
            placeholder="e.g. 4155551234 or +14155551234"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleCall()}
          />
          <p className="text-xs text-gray-400">US numbers: enter 10 digits. Include country code for international.</p>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleCall} disabled={!phone || loading} className="gap-1.5">
            {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            Call Me
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
