import { CheckCircle2, X, Minus, Upload } from 'lucide-react'
import { useUpload } from '../../context/UploadContext'
import { formatBytes } from '../../utils/formatBytes'

export default function UploadPanel() {
  const { uploads, minimized, setMinimized, dismiss, clearCompleted } = useUpload()

  if (!uploads.length) return null

  const active = uploads.filter((u) => u.status === 'uploading').length
  const done = uploads.filter((u) => u.status === 'done').length
  const allDone = active === 0

  return (
    <div className="fixed bottom-4 right-4 z-40 w-[calc(100vw-2rem)] max-w-sm">
      <div className="surface bg-bg-elevated shadow-modal rounded-xl overflow-hidden animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-border-subtle">
          <div className="flex items-center gap-2">
            <Upload className="w-3.5 h-3.5 text-brand" />
            <span className="text-sm font-medium text-text">
              {allDone ? 'Uploads complete' : `Uploading ${active} ${active === 1 ? 'file' : 'files'}`}
            </span>
          </div>
          <div className="flex items-center gap-0.5">
            {allDone && done > 0 && (
              <button
                onClick={clearCompleted}
                className="text-2xs text-text-muted hover:text-text-secondary px-1.5 py-1 transition-colors"
              >
                Clear
              </button>
            )}
            <button
              onClick={() => setMinimized(!minimized)}
              className="text-text-muted hover:text-text p-1 rounded transition-colors"
              aria-label={minimized ? 'Expand uploads' : 'Minimize uploads'}
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* List */}
        {!minimized && (
          <div className="max-h-[260px] overflow-y-auto p-2 space-y-1">
            {uploads.map((u) => (
              <div key={u.id} className="px-2 py-2 rounded-md hover:bg-bg-hover/50 transition-colors group">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2 min-w-0">
                    {u.status === 'done' ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" />
                    ) : (
                      <div className="w-3.5 h-3.5 rounded-full border border-brand/40 border-t-brand animate-spin shrink-0" />
                    )}
                    <span className="text-sm text-text truncate">{u.name}</span>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="text-2xs text-text-muted tabular-nums">
                      {u.status === 'done' ? formatBytes(u.size) : `${u.progress}%`}
                    </span>
                    {u.status === 'done' && (
                      <button
                        onClick={() => dismiss(u.id)}
                        className="text-text-muted hover:text-text opacity-0 group-hover:opacity-100 transition-opacity p-0.5"
                        aria-label="Dismiss"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
                <div className="h-1 bg-bg-hover rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-150 ${u.status === 'done' ? 'bg-success' : 'bg-brand'}`}
                    style={{ width: `${u.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
