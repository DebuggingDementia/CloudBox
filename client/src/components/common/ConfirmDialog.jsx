import { AlertTriangle } from 'lucide-react'
import Modal from './Modal'
import Button from './Button'

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = 'Are you sure?',
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  loading = false,
}) {
  return (
    <Modal open={open} onClose={onClose} size="sm" showClose={false}>
      <div className="flex gap-3.5">
        <div className="w-9 h-9 rounded-full bg-danger/10 flex items-center justify-center shrink-0">
          <AlertTriangle className="w-4.5 h-4.5 text-danger" />
        </div>
        <div className="flex-1">
          <h2 className="text-base font-semibold text-text">{title}</h2>
          <p className="mt-1.5 text-sm text-text-secondary leading-relaxed">{message}</p>
        </div>
      </div>
      <div className="flex items-center justify-end gap-2 mt-5 -mb-1">
        <Button variant="secondary" onClick={onClose} disabled={loading}>
          {cancelLabel}
        </Button>
        <Button variant="danger" onClick={onConfirm} loading={loading}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  )
}
