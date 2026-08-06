import { createPortal } from 'react-dom'
import { useEffect } from 'react'
import { X, Download, FileWarning } from 'lucide-react'
import Modal from '../common/Modal'
import Button from '../common/Button'
import { getFileType, isImage, isText, isPdf, isPreviewable } from '../../utils/fileTypes'
import { formatBytes } from '../../utils/formatBytes'
import { formatAbsoluteDate } from '../../utils/formatDate'

export default function FilePreview({ item, onClose, onDownload }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!item) return null
  if (item.type === 'folder') return null

  const typeInfo = getFileType(item.ext)
  const previewable = isPreviewable(item.ext)

  return (
    <Modal open={!!item} onClose={onClose} size="xl" showClose={false}>
      {/* Header */}
      <div className="flex items-center justify-between gap-4 -mt-2 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className={`w-9 h-9 rounded-md flex items-center justify-center shrink-0 ${typeInfo.bg}`}>
            <typeInfo.icon className={`w-4.5 h-4.5 ${typeInfo.color}`} />
          </div>
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-text truncate">{item.name}</h2>
            <p className="text-xs text-text-muted mt-0.5">
              {typeInfo.label} · {formatBytes(item.size)} · {formatAbsoluteDate(item.modifiedAt)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <Button variant="secondary" size="sm" onClick={() => onDownload?.(item)}>
            <Download className="w-3.5 h-3.5" />
            Download
          </Button>
          <button
            onClick={onClose}
            className="text-text-muted hover:text-text p-1.5 rounded-md hover:bg-bg-hover transition-colors"
            aria-label="Close preview"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Preview body */}
      <div className="bg-bg-secondary border border-border-subtle rounded-lg overflow-hidden min-h-[320px] max-h-[60vh] flex items-center justify-center">
        {isImage(item.ext) && (
          <div className={`w-full h-full flex items-center justify-center ${typeInfo.bg}`}>
            <typeInfo.icon className={`w-24 h-24 ${typeInfo.color}`} />
          </div>
        )}
        {isPdf(item.ext) && (
          <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-8">
            <div className={`w-16 h-16 rounded-lg flex items-center justify-center ${typeInfo.bg}`}>
              <typeInfo.icon className={`w-8 h-8 ${typeInfo.color}`} />
            </div>
            <p className="text-sm text-text-secondary">PDF preview placeholder</p>
          </div>
        )}
        {isText(item.ext) && (
          <div className="w-full h-full p-5 overflow-auto">
            <pre className="text-sm text-text-secondary font-mono whitespace-pre-wrap leading-relaxed">
{`# ${item.name}

This is a mock text preview. When connected to the backend, the file
contents will be streamed here from object storage.

File: ${item.name}
Type: ${typeInfo.label}
Size: ${formatBytes(item.size)}
Modified: ${formatAbsoluteDate(item.modifiedAt)}`}
            </pre>
          </div>
        )}
        {!previewable && (
          <div className="flex flex-col items-center justify-center gap-3 p-10 text-center">
            <FileWarning className="w-10 h-10 text-text-muted" />
            <p className="text-sm font-medium text-text">Preview not available</p>
            <p className="text-xs text-text-muted max-w-xs">
              This file type ({typeInfo.label}) can't be previewed in the browser.
            </p>
            <Button variant="secondary" size="sm" onClick={() => onDownload?.(item)} className="mt-2">
              <Download className="w-3.5 h-3.5" />
              Download file
            </Button>
          </div>
        )}
      </div>
    </Modal>
  )
}
