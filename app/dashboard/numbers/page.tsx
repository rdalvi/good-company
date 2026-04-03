export const dynamic = 'force-dynamic'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Phone } from 'lucide-react'

async function getPhoneNumbers() {
  try {
    const base = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
    const res = await fetch(`${base}/api/phone-numbers`, { cache: 'no-store' })
    if (!res.ok) return []
    return res.json()
  } catch {
    return []
  }
}

export default async function NumbersPage() {
  const numbers = await getPhoneNumbers()

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Phone Numbers</h1>
        <p className="text-sm text-gray-500 mt-1">
          Provisioned numbers for your companion network. Each companion gets a unique number.
        </p>
      </div>

      {numbers.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="text-4xl mb-3">📞</div>
          <div className="text-sm font-medium text-gray-900 mb-1">No numbers provisioned</div>
          <div className="text-sm text-gray-500">
            Phone numbers are automatically created when you create a companion.
          </div>
        </Card>
      ) : (
        <Card>
          <div className="divide-y divide-gray-100">
            {numbers.map((num: { id: string; number: string; name?: string; assistantId?: string; createdAt: string }) => (
              <div key={num.id} className="px-5 py-3 flex items-center gap-4">
                <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <div className="flex-1">
                  <div className="font-mono text-sm text-gray-900">{num.number}</div>
                  {num.name && (
                    <div className="text-xs text-gray-500">{num.name}</div>
                  )}
                </div>
                <Badge variant={num.assistantId ? 'default' : 'secondary'} className="text-xs">
                  {num.assistantId ? 'Assigned' : 'Unassigned'}
                </Badge>
                <div className="text-xs text-gray-400">
                  {new Date(num.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
