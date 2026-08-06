import { useState } from 'react'
import {
  Upload,
  FolderPlus,
  ArrowDownUp,
  Filter,
  List,
  LayoutGrid,
  Download,
  FolderInput,
  Trash2,
  Pencil,
  X,
} from 'lucide-react'
import UploadButton from '../upload/UploadButton'
import Dropdown, { DropdownItem } from '../common/Dropdown'

const sortOptions = [
  { key: 'name-asc', label: 'Name (A–Z)' },
  { key: 'name-desc', label: 'Name (Z–A)' },
  { key: 'modified-desc', label: 'Last modified (newest)' },
  { key: 'modified-asc', label: 'Last modified (oldest)' },
  { key: 'size-desc', label: 'Size (largest)' },
  { key: 'size-asc', label: 'Size (smallest)' },
]

export default function DriveToolbar({
  title,
  onNewFolder,
  onSort,
  sortBy,
  view,
  onViewChange,
  selectedItems = [],
  onClearSelection,
  onAction,
  showNewFolder = true,
  showUpload = true,
}) {
  const [filterType, setFilterType] = useState('all')

  const hasSelection = selectedItems.length > 0
  const singleSelection = selectedItems.length === 1

  return (
    <div className="flex flex-col gap-3 mb-4">
      {/* Selection toolbar */}
      {hasSelection && (
        <div className="flex items-center justify-between gap-2 surface bg-bg-elevated px-3 py-2 animate-slide-up">
          <div className="flex items-center gap-2">
            <span className="text-sm text-text-secondary">
              {selectedItems.length} {selectedItems.length === 1 ? 'item' : 'items'} selected
            </span>
            <button
              onClick={onClearSelection}
              className="text-text-muted hover:text-text p-1 rounded transition-colors"
              aria-label="Clear selection"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex items-center gap-1">
            {singleSelection && (
              <button
                onClick={() => onAction('rename', selectedItems[0])}
                className="btn-ghost text-xs"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Rename</span>
              </button>
            )}
            <button onClick={() => onAction('download', selectedItems[0])} className="btn-ghost text-xs">
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download</span>
            </button>
            <button onClick={() => onAction('move', selectedItems[0])} className="btn-ghost text-xs">
              <FolderInput className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Move</span>
            </button>
            <button
              onClick={() => onAction('delete', selectedItems[0])}
              className="btn-ghost text-xs text-danger hover:bg-danger/10"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Delete</span>
            </button>
          </div>
        </div>
      )}

      {/* Main toolbar */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-semibold text-text tracking-tight">{title}</h1>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {showUpload && <UploadButton variant="secondary" size="sm" />}
          {showNewFolder && (
            <button onClick={onNewFolder} className="btn-secondary text-xs">
              <FolderPlus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New folder</span>
            </button>
          )}

          <div className="w-px h-5 bg-border mx-1 hidden sm:block" />

          {/* Sort */}
          <Dropdown
            align="right"
            trigger={
              <button className="btn-ghost text-xs" aria-label="Sort">
                <ArrowDownUp className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sort</span>
              </button>
            }
          >
            {({ close }) => (
              <>
                {sortOptions.map((opt) => (
                  <DropdownItem
                    key={opt.key}
                    onClick={() => { onSort(opt.key); close() }}
                  >
                    <span className={sortBy === opt.key ? 'text-brand font-medium' : ''}>
                      {opt.label}
                    </span>
                  </DropdownItem>
                ))}
              </>
            )}
          </Dropdown>

          {/* Filter */}
          <Dropdown
            align="right"
            trigger={
              <button className="btn-ghost text-xs" aria-label="Filter">
                <Filter className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Filter</span>
              </button>
            }
          >
            {({ close }) => (
              <>
                <DropdownItem onClick={() => { setFilterType('all'); close() }}>
                  <span className={filterType === 'all' ? 'text-brand font-medium' : ''}>All types</span>
                </DropdownItem>
                <DropdownItem onClick={() => { setFilterType('folder'); close() }}>
                  <span className={filterType === 'folder' ? 'text-brand font-medium' : ''}>Folders</span>
                </DropdownItem>
                <DropdownItem onClick={() => { setFilterType('file'); close() }}>
                  <span className={filterType === 'file' ? 'text-brand font-medium' : ''}>Files</span>
                </DropdownItem>
              </>
            )}
          </Dropdown>

          {/* View toggle */}
          <div className="flex items-center bg-bg-elevated border border-border rounded-md p-0.5">
            <button
              onClick={() => onViewChange('list')}
              className={`p-1.5 rounded transition-colors ${view === 'list' ? 'bg-bg-hover text-text' : 'text-text-muted hover:text-text-secondary'}`}
              aria-label="List view"
            >
              <List className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onViewChange('grid')}
              className={`p-1.5 rounded transition-colors ${view === 'grid' ? 'bg-bg-hover text-text' : 'text-text-muted hover:text-text-secondary'}`}
              aria-label="Grid view"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
