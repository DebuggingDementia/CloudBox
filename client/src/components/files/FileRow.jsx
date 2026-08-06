import { useState } from 'react'
import {
  MoreHorizontal,
  Star,
  Folder,
  Eye,
  Download,
  Pencil,
  FolderInput,
  Copy,
  Trash2,
  RotateCcw,
} from 'lucide-react'
import { getFileType } from '../../utils/fileTypes'
import { formatBytes } from '../../utils/formatBytes'
import { formatDate } from '../../utils/formatDate'
import Dropdown, { DropdownItem, DropdownSeparator } from '../common/Dropdown'

export default function FileRow({
  item,
  selected,
  onToggleSelect,
  onOpen,
  onAction,
  onToggleStar,
  menuMode = 'default',
}) {
  const [hovered, setHovered] = useState(false)
  const isFolder = item.type === 'folder'
  const typeInfo = isFolder ? null : getFileType(item.ext)
  const Icon = isFolder ? Folder : typeInfo.icon

  return (
    <div
      onClick={() => onOpen?.(item)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group grid grid-cols-[1fr_120px_140px_90px_40px] gap-4 px-4 py-2.5 border-b border-border-subtle last:border-0 items-center cursor-default transition-colors ${
        selected ? 'bg-brand/10' : 'hover:bg-bg-hover/60'
      }`}
    >
      {/* Name + checkbox */}
      <div className="flex items-center gap-3 min-w-0">
        <input
          type="checkbox"
          checked={!!selected}
          onChange={(e) => { e.stopPropagation(); onToggleSelect?.(item) }}
          onClick={(e) => e.stopPropagation()}
          className="w-3.5 h-3.5 rounded border-border bg-transparent accent-brand cursor-pointer shrink-0"
          aria-label={`Select ${item.name}`}
        />
        <div
          className={`w-8 h-8 rounded-md flex items-center justify-center shrink-0 ${
            isFolder ? 'bg-brand/10' : typeInfo.bg
          }`}
        >
          <Icon className={`w-4 h-4 ${isFolder ? 'text-brand' : typeInfo.color}`} />
        </div>
        <div className="min-w-0">
          <p className="text-sm text-text truncate">{item.name}</p>
        </div>
        {item.starred && <Star className="w-3 h-3 text-warning fill-warning shrink-0" />}
      </div>

      {/* Owner */}
      <div className="text-sm text-text-secondary truncate hidden sm:block">me</div>

      {/* Modified */}
      <div className="text-sm text-text-secondary truncate hidden sm:block">
        {formatDate(item.modifiedAt)}
      </div>

      {/* Size */}
      <div className="text-sm text-text-secondary truncate hidden sm:block">
        {isFolder ? '—' : formatBytes(item.size)}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end">
        <button
          onClick={(e) => { e.stopPropagation(); onToggleStar?.(item) }}
          className={`p-1.5 rounded transition-colors ${
            item.starred ? 'text-warning' : 'text-text-muted hover:text-text opacity-0 group-hover:opacity-100'
          }`}
          aria-label={item.starred ? 'Unstar' : 'Star'}
        >
          <Star className={`w-3.5 h-3.5 ${item.starred ? 'fill-warning' : ''}`} />
        </button>
        <Dropdown
          align="right"
          trigger={
            <button
              onClick={(e) => e.stopPropagation()}
              className="p-1.5 rounded text-text-muted hover:text-text hover:bg-bg-hover transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
              aria-label="More actions"
            >
              <MoreHorizontal className="w-3.5 h-3.5" />
            </button>
          }
        >
          {({ close }) => (
            <>
              {menuMode === 'trash' ? (
                <>
                  <DropdownItem icon={RotateCcw} onClick={() => { onAction('restore', item); close() }}>Restore</DropdownItem>
                  <DropdownSeparator />
                  <DropdownItem icon={Trash2} danger onClick={() => { onAction('delete', item); close() }}>Delete forever</DropdownItem>
                </>
              ) : (
                <>
                  <DropdownItem icon={Eye} onClick={() => { onAction('preview', item); close() }}>Preview</DropdownItem>
                  <DropdownItem icon={Download} onClick={() => { onAction('download', item); close() }}>Download</DropdownItem>
                  <DropdownItem icon={Pencil} onClick={() => { onAction('rename', item); close() }}>Rename</DropdownItem>
                  <DropdownItem icon={FolderInput} onClick={() => { onAction('move', item); close() }}>Move</DropdownItem>
                  <DropdownItem icon={Copy} onClick={() => { onAction('copy', item); close() }}>Make a copy</DropdownItem>
                  <DropdownSeparator />
                  <DropdownItem icon={Trash2} danger onClick={() => { onAction('delete', item); close() }}>Delete</DropdownItem>
                </>
              )}
            </>
          )}
        </Dropdown>
      </div>
    </div>
  )
}
