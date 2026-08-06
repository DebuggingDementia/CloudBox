import { Star, MoreHorizontal, Folder } from 'lucide-react'
import { getFileType, isImage } from '../../utils/fileTypes'
import { formatBytes } from '../../utils/formatBytes'
import { formatDate } from '../../utils/formatDate'
import Dropdown, { DropdownItem, DropdownSeparator } from '../common/Dropdown'
import {
  Eye,
  Download,
  Pencil,
  FolderInput,
  Copy,
  Trash2,
  RotateCcw,
} from 'lucide-react'

export default function FileCard({
  item,
  selected,
  onToggleSelect,
  onOpen,
  onAction,
  onToggleStar,
  menuMode = 'default',
}) {
  const isFolder = item.type === 'folder'
  const typeInfo = isFolder ? null : getFileType(item.ext)
  const Icon = isFolder ? Folder : typeInfo.icon

  return (
    <div
      onClick={() => onOpen?.(item)}
      className={`group surface p-3 cursor-default transition-all duration-150 ${
        selected ? 'ring-1 ring-brand bg-brand/5' : 'hover:bg-bg-hover/60'
      }`}
    >
      {/* Thumbnail / icon area */}
      <div className="relative mb-3">
        {isImage(item.ext) ? (
          <div className="w-full aspect-[4/3] rounded-md bg-bg-hover overflow-hidden flex items-center justify-center">
            <div className={`w-full h-full flex items-center justify-center ${typeInfo.bg}`}>
              <Icon className={`w-8 h-8 ${typeInfo.color}`} />
            </div>
          </div>
        ) : (
          <div className="w-full aspect-[4/3] rounded-md bg-bg-hover flex items-center justify-center">
            {isFolder ? (
              <Folder className="w-9 h-9 text-brand" />
            ) : (
              <Icon className={`w-8 h-8 ${typeInfo.color}`} />
            )}
          </div>
        )}
        <input
          type="checkbox"
          checked={!!selected}
          onChange={(e) => { e.stopPropagation(); onToggleSelect?.(item) }}
          onClick={(e) => e.stopPropagation()}
          className="absolute top-1.5 left-1.5 w-3.5 h-3.5 rounded border-border bg-bg/80 accent-brand cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
          aria-label={`Select ${item.name}`}
        />
        {item.starred && (
          <Star className="absolute top-1.5 right-1.5 w-3.5 h-3.5 text-warning fill-warning" />
        )}
      </div>

      {/* Info */}
      <div className="flex items-start justify-between gap-1">
        <div className="min-w-0">
          <p className="text-sm text-text truncate">{item.name}</p>
          <p className="text-2xs text-text-muted mt-0.5">
            {isFolder ? formatDate(item.modifiedAt) : `${formatBytes(item.size)} · ${formatDate(item.modifiedAt)}`}
          </p>
        </div>
        <Dropdown
          align="right"
          trigger={
            <button
              onClick={(e) => e.stopPropagation()}
              className="p-1 rounded text-text-muted hover:text-text hover:bg-bg-hover transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 shrink-0"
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
