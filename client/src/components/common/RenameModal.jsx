import { useEffect, useRef, useState } from 'react'
import { Pencil } from 'lucide-react'
import Modal from './Modal'
import Button from './Button'

const MAX_NAME = 120

export default function RenameModal({ open, item, onClose, onConfirm }) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (open && item) {
      setName(item.name)
      setError('')
      setTimeout(() => {
        inputRef.current?.focus()
        inputRef.current?.select()
      }, 50)
    }
  }, [open, item])

  const validate = (value) => {
    if (!value.trim()) return 'Name cannot be empty.'
    if (value.length > MAX_NAME) return `Name must be ${MAX_NAME} characters or fewer.`
    if (/[<>:"/\\|?*]/.test(value)) return 'Name contains invalid characters.'
    return ''
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const err = validate(name)
    if (err) {
      setError(err)
      return
    }
    await onConfirm?.(name.trim())
  }

  return (
    <Modal open={open} onClose={onClose} size="sm" showClose>
      <form onSubmit={handleSubmit} className="-mt-1">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-8 h-8 rounded-md bg-brand/10 flex items-center justify-center">
            <Pencil className="w-4 h-4 text-brand" />
          </div>
          <h2 className="text-base font-semibold text-text">Rename</h2>
        </div>

        <label htmlFor="rename-input" className="block text-sm text-text-secondary mb-1.5">
          New name
        </label>
        <input
          ref={inputRef}
          id="rename-input"
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value)
            if (error) setError('')
          }}
          maxLength={MAX_NAME}
          className={`input ${error ? 'border-danger focus:border-danger focus:ring-danger' : ''}`}
          aria-invalid={!!error}
        />
        {error && <p className="mt-1.5 text-xs text-danger">{error}</p>}

        <div className="flex items-center justify-end gap-2 mt-5 -mb-1">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="primary">Save</Button>
        </div>
      </form>
    </Modal>
  )
}
