import { useEffect, useRef, useState } from 'react'
import { CloudUpload } from 'lucide-react'
import { useUpload } from '../../context/UploadContext'

// Wraps the main content area to detect drag-and-drop and trigger uploads.
export default function DropZone({ children, className = '' }) {
  const { startUpload } = useUpload()
  const [dragging, setDragging] = useState(false)
  const dragCounter = useRef(0)

  useEffect(() => {
    const onDragOver = (e) => e.preventDefault()
    document.addEventListener('dragover', onDragOver)
    return () => document.removeEventListener('dragover', onDragOver)
  }, [])

  const onDragEnter = (e) => {
    e.preventDefault()
    if (e.dataTransfer?.types?.includes('Files')) {
      dragCounter.current++
      setDragging(true)
    }
  }
  const onDragLeave = (e) => {
    e.preventDefault()
    dragCounter.current--
    if (dragCounter.current <= 0) {
      dragCounter.current = 0
      setDragging(false)
    }
  }
  const onDrop = (e) => {
    e.preventDefault()
    dragCounter.current = 0
    setDragging(false)
    if (e.dataTransfer?.files?.length) startUpload(e.dataTransfer.files)
  }

  return (
    <div
      className={`relative ${className}`}
      onDragEnter={onDragEnter}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      {children}
      {dragging && (
        <div className="absolute inset-0 z-30 pointer-events-none rounded-xl border-2 border-dashed border-brand bg-brand/5 flex items-center justify-center animate-fade-in">
          <div className="flex flex-col items-center gap-3 text-brand">
            <CloudUpload className="w-10 h-10" />
            <p className="text-sm font-medium">Drop files to upload</p>
          </div>
        </div>
      )}
    </div>
  )
}
