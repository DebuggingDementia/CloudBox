import { createPortal } from 'react-dom'
import { useEffect, useRef } from 'react'
import {
  Eye,
  Download,
  Pencil,
  FolderInput,
  Copy,
  Trash2,
} from 'lucide-react'

export default function FileContextMenu({
  position,
  item,
  onAction,
  onClose,
}) {
  const ref = useRef(null)

  useEffect(() => {
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose()
    }
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  if (!position || !item) return null

  // Clamp within viewport
  const maxLeft = window.innerWidth - 200
  const maxTop = window.innerHeight - 320
  const left = Math.min(position.x, maxLeft)
  const top = Math.min(position.y, maxTop)

  const actions = [
    { key: 'preview', label: 'Preview', icon: Eye },
    { key: 'download', label: 'Download', icon: Download },
    { key: 'rename', label: 'Rename', icon: Pencil },
    { key: 'move', label: 'Move', icon: FolderInput },
    { key: 'copy', label: 'Make a copy', icon: Copy },
    { key: 'separator' },
    { key: 'delete', label: 'Delete', icon: Trash2, danger: true },
  ]

  return createPortal(
    <div
      ref={ref}
      className="fixed z-50 min-w-[180px] surface bg-bg-elevated shadow-menu rounded-lg p-1 animate-scale-in"
      style={{ left, top }}
      role="menu"
    >
      {actions.map((a, i) =>
        a.key === 'separator' ? (
          <div key={i} className="my-1 h-px bg-border" />
        ) : (
          <button
            key={a.key}
            role="menuitem"
            onClick={() => {
              onAction(a.key, item)
              onClose()
            }}
            className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-sm transition-colors ${
              a.danger
                ? 'text-danger hover:bg-danger/10'
                : 'text-text-secondary hover:text-text hover:bg-bg-hover'
            }`}
          >
            <a.icon className="w-3.5 h-3.5 shrink-0" />
            {a.label}
          </button>
        ),
      )}
    </div>,
    document.body,
  )
}
