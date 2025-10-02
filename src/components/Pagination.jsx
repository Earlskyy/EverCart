import React from 'react'

export default function Pagination({
  page,
  total,
  limit,
  onPrev,
  onNext,
  onFirst,
  onLast,
  disablePrev = false,
  disableNext = false
}) {
  const totalPages = Math.ceil(total / limit)

  return (
    <div className="flex items-center justify-center gap-3 mt-6">
      <button
        onClick={onFirst}
        disabled={disablePrev}
        className="px-3 py-1 border rounded disabled:opacity-50"
      >
        « First
      </button>

      <button
        onClick={onPrev}
        disabled={disablePrev}
        className="px-3 py-1 border rounded disabled:opacity-50"
      >
        Prev
      </button>

      <div>
        Page {page + 1} of {totalPages}
      </div>

      <button
        onClick={onNext}
        disabled={disableNext}
        className="px-3 py-1 border rounded disabled:opacity-50"
      >
        Next
      </button>

      <button
        onClick={onLast}
        disabled={disableNext}
        className="px-3 py-1 border rounded disabled:opacity-50"
      >
        Last »
      </button>
    </div>
  )
}
