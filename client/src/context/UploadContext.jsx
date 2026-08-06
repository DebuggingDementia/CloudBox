import { createContext, useCallback, useContext, useRef, useState } from 'react'
import UploadPanel from '../components/upload/UploadPanel'

const UploadContext = createContext(null)

// Mock upload engine. Simulates progress for dropped/selected files so the UI
// is fully functional. Real upload logic (request upload URL, PUT to R2,
// complete) can replace the `startUpload` implementation later.
export function UploadProvider({ children }) {
  const [uploads, setUploads] = useState([])
  const [minimized, setMinimized] = useState(false)
  const timers = useRef(new Map())

  const dismiss = useCallback((id) => {
    setUploads((prev) => prev.filter((u) => u.id !== id))
  }, [])

  const startUpload = useCallback((files) => {
    const fileArr = Array.from(files)
    if (!fileArr.length) return
    const batch = fileArr.map((f) => ({
      id: `up-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: f.name || 'Untitled',
      size: f.size || 0,
      progress: 0,
      status: 'uploading',
    }))
    setUploads((prev) => [...prev, ...batch])
    setMinimized(false)

    batch.forEach((item) => {
      const duration = 1400 + Math.random() * 1800
      const start = Date.now()
      const tick = () => {
        const elapsed = Date.now() - start
        const pct = Math.min(100, Math.round((elapsed / duration) * 100))
        setUploads((prev) =>
          prev.map((u) => (u.id === item.id ? { ...u, progress: pct } : u)),
        )
        if (pct < 100) {
          timers.current.set(item.id, setTimeout(tick, 120))
        } else {
          setUploads((prev) =>
            prev.map((u) => (u.id === item.id ? { ...u, status: 'done', progress: 100 } : u)),
          )
          timers.current.delete(item.id)
        }
      }
      timers.current.set(item.id, setTimeout(tick, 120))
    })
  }, [])

  const clearCompleted = useCallback(() => {
    setUploads((prev) => prev.filter((u) => u.status !== 'done'))
  }, [])

  const value = { uploads, minimized, setMinimized, startUpload, dismiss, clearCompleted }

  return (
    <UploadContext.Provider value={value}>
      {children}
      <UploadPanel />
    </UploadContext.Provider>
  )
}

export function useUpload() {
  const ctx = useContext(UploadContext)
  if (!ctx) throw new Error('useUpload must be used within UploadProvider')
  return ctx
}
