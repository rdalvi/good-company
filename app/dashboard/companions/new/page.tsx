import { CompanionForm } from '@/components/companions/companion-form'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

export default function NewCompanionPage() {
  return (
    <div className="p-8 max-w-3xl mx-auto space-y-6">
      <div>
        <Link
          href="/dashboard/companions"
          className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-3"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          Back to companions
        </Link>
        <h1 className="text-2xl font-semibold text-gray-900">New Companion</h1>
        <p className="text-sm text-gray-500 mt-1">
          Create an AI voice companion that will make regular check-in calls.
          A dedicated phone number will be automatically provisioned.
        </p>
      </div>
      <CompanionForm />
    </div>
  )
}
