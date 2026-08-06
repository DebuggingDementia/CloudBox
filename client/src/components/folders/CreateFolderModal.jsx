import { useEffect, useRef, useState } from 'react'
import { FolderPlus } from 'lucide-react'
import Modal from '../common/Modal'
import Button from '../common/Button'

const MAX_NAME = 120

export default function CreateFolderModal({ open, onClose, onCreate }) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) {
      setName('')
      setError('')
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  const validate = (value) => {
    if (!value.trim()) return 'Folder name cannot be empty.'
    if (value.length > MAX_NAME) return `Folder name must be ${MAX_NAME} characters or fewer.`
    if (/[<>:"/\\|?*]/.test(value)) return 'Folder name contains invalid characters.'
    return ''
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const err = validate(name)
    if (err) {
      setError(err)
      return
    }
    setLoading(true)
    try {
      await onCreate?.(name.trim())
      onClose()
    } catch {
      setError('Could not create folder. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} size="sm" showClose>
      <form onSubmit={handleSubmit} className="-mt-1">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-8 h-8 rounded-md bg-brand/10 flex items-center justify-center">
            <FolderPlus className="w-4 h-4 text-brand" />
          </div>
          <h2 className="text-base font-semibold text-text">Create new folder</h2>
        </div>

        <label htmlFor="folder-name" className="block text-sm text-text-secondary mb-1.5">
          Folder name
        </label>
        <input
          ref={inputRef}
          id="folder-name"
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value)
            if (error) setError('')
          }}
          placeholder="Untitled folder"
          maxLength={MAX_NAME}
          className={`input ${error ? 'border-danger focus:border-danger focus:ring-danger' : ''}`}
          aria-invalid={!!error}
          aria-describedby={error ? 'folder-name-error' : undefined}
        />
        {error && (
          <p id="folder-name-error" className="mt-1.5 text-xs text-danger">
            {error}
          </p>
        )}
        <p className="mt-1.5 text-2xs text-text-muted">
          {name.length}/{MAX_NAME}
        </p>

        <div className="flex items-center justify-end gap-2 mt-5 -mb-1">
          <Button type="button" variant="secondary" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={loading}>
            Create folder
          </Button>
        </div>
      </form>
    </Modal>
  )
}
