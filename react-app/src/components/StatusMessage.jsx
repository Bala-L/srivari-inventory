export function StatusMessage({ status, className = '' }) {
  if (!status?.message) return null

  const toneClass =
    status.type === 'success'
      ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
      : status.type === 'warning'
      ? 'border-amber-200 bg-amber-50 text-amber-700'
      : 'border-red-200 bg-red-50 text-red-600'

  return (
    <div
      role="status"
      className={`rounded-xl border px-4 py-3 text-sm font-medium ${toneClass} ${className}`}
    >
      {status.message}
    </div>
  )
}
