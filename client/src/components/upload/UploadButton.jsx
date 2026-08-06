import { useRef } from 'react'
import { Upload } from 'lucide-react'
import { useUpload } from '../../context/UploadContext'

export default function UploadButton({ variant = 'secondary', size = 'md', className = '', children = 'Upload' }) {
  const inputRef = useRef(null)
  const { startUpload } = useUpload()

  const openPicker = () => inputRef.current?.click()

  const onChange = (e) => {
    if (e.target.files?.length) startUpload(e.target.files)
    e.target.value = ''
  }

  return (
    <>
      <button
        type="button"
        onClick={openPicker}
        className={variant === 'primary' ? `btn-primary ${size === 'sm' ? 'px-2.5 py-1 text-xs' : ''} ${className}` : `btn-secondary ${size === 'sm' ? 'px-2.5 py-1 text-xs' : ''} ${className}`}
      >
        <Upload className="w-3.5 h-3.5" />
        {children}
      </button>
      <input
        ref={inputRef}
        type="file"
        multiple
        className="hidden"
        onChange={onChange}
        aria-label="Upload files"
      />
    </>
  )
}
