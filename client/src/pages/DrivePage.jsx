import { useCallback, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FolderOpen, Upload, FolderPlus } from 'lucide-react'
import { useDriveItems } from '../hooks/useDriveItems'
import { useFileActions } from '../hooks/useFileActions'
import { useToast } from '../context/ToastContext'
import { useSearch } from '../context/SearchContext'
import * as folderService from '../services/folderService'
import DriveToolbar from '../components/files/DriveToolbar'
import FileTable from '../components/files/FileTable'
import FileGrid from '../components/files/FileGrid'
import DropZone from '../components/upload/DropZone'
import UploadButton from '../components/upload/UploadButton'
import CreateFolderModal from '../components/folders/CreateFolderModal'
import RenameModal from '../components/common/RenameModal'
import ConfirmDialog from '../components/common/ConfirmDialog'
import FilePreview from '../components/files/FilePreview'
import { FileTableSkeleton, FileGridSkeleton } from '../components/common/Skeleton'

function sortItems(items, sortBy) {
  const sorted = [...items]
  switch (sortBy) {
    case 'name-asc': return sorted.sort((a, b) => a.name.localeCompare(b.name))
    case 'name-desc': return sorted.sort((a, b) => b.name.localeCompare(a.name))
    case 'modified-desc': return sorted.sort((a, b) => new Date(b.modifiedAt) - new Date(a.modifiedAt))
    case 'modified-asc': return sorted.sort((a, b) => new Date(a.modifiedAt) - new Date(b.modifiedAt))
    case 'size-desc': return sorted.sort((a, b) => (b.size || 0) - (a.size || 0))
    case 'size-asc': return sorted.sort((a, b) => (a.size || 0) - (b.size || 0))
    default: return sorted
  }
}

export default function DrivePage({ parentId = null, title = 'My Drive', breadcrumbs = [] }) {
  const navigate = useNavigate()
  const { toast } = useToast()
  const { query: searchQuery } = useSearch()
  const [view, setView] = useState('list')
  const [sortBy, setSortBy] = useState('modified-desc')
  const [showCreateFolder, setShowCreateFolder] = useState(false)

  const { items, loading, selectedIds, selectedItems, toggleSelect, clearSelection, reload } =
    useDriveItems({ parentId })

  const actions = useFileActions({ onReload: reload, toast })

  const handleOpen = useCallback((item) => {
    if (item.type === 'folder') {
      navigate(`/drive/folder/${item.id}`)
    } else {
      actions.setPreviewItem(item)
    }
  }, [navigate, actions])

  const handleCreateFolder = async (name) => {
    try {
      await folderService.createFolder(name, parentId)
      toast(`Folder "${name}" created`, 'success')
      reload()
    } catch {
      toast('Could not create folder', 'error')
    }
  }

  const filtered = useMemo(() => {
    let result = items
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter((i) => i.name.toLowerCase().includes(q))
    }
    return sortItems(result, sortBy)
  }, [items, searchQuery, sortBy])

  const isEmpty = !loading && filtered.length === 0 && !searchQuery
  const isSearching = !!searchQuery

  return (
    <DropZone className="p-4 md:p-6">
      <DriveToolbar
        title={title}
        onNewFolder={() => setShowCreateFolder(true)}
        onSort={setSortBy}
        sortBy={sortBy}
        view={view}
        onViewChange={setView}
        selectedItems={selectedItems}
        onClearSelection={clearSelection}
        onAction={actions.handleAction}
      />

      {loading ? (
        view === 'list' ? <FileTableSkeleton /> : <FileGridSkeleton />
      ) : isEmpty ? (
        <EmptyDrive onUpload={() => {}} onCreateFolder={() => setShowCreateFolder(true)} />
      ) : filtered.length === 0 ? (
        <EmptySearch />
      ) : (
        view === 'list' ? (
          <FileTable
            items={filtered}
            selectedIds={selectedIds}
            onToggleSelect={toggleSelect}
            onOpen={handleOpen}
            onAction={actions.handleAction}
            onToggleStar={(item) => actions.handleAction('star', item)}
          />
        ) : (
          <FileGrid
            items={filtered}
            selectedIds={selectedIds}
            onToggleSelect={toggleSelect}
            onOpen={handleOpen}
            onAction={actions.handleAction}
            onToggleStar={(item) => actions.handleAction('star', item)}
          />
        )
      )}

      {/* Modals */}
      <CreateFolderModal
        open={showCreateFolder}
        onClose={() => setShowCreateFolder(false)}
        onCreate={handleCreateFolder}
      />
      <RenameModal
        open={actions.renameState.open}
        item={actions.renameState.item}
        onClose={() => actions.setRenameState({ open: false, item: null })}
        onConfirm={actions.confirmRename}
      />
      <ConfirmDialog
        open={actions.confirmState.open}
        onClose={() => actions.setConfirmState({ open: false, items: [] })}
        onConfirm={actions.confirmDelete}
        loading={actions.loading}
        title="Move to trash?"
        message={
          actions.confirmState.items.length === 1
            ? `"${actions.confirmState.items[0]?.name}" will be moved to Trash. You can restore it later.`
            : `${actions.confirmState.items.length} items will be moved to Trash. You can restore them later.`
        }
        confirmLabel="Move to trash"
      />
      <FilePreview
        item={actions.previewItem}
        onClose={() => actions.setPreviewItem(null)}
        onDownload={(item) => actions.handleAction('download', item)}
      />
    </DropZone>
  )
}

function EmptyDrive({ onUpload, onCreateFolder }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-14 h-14 rounded-xl bg-bg-elevated border border-border flex items-center justify-center mb-4">
        <FolderOpen className="w-7 h-7 text-text-muted" />
      </div>
      <h3 className="text-base font-medium text-text mb-1">Your drive is empty</h3>
      <p className="text-sm text-text-secondary mb-5 max-w-xs">
        Upload your first file or create a folder to get started.
      </p>
      <div className="flex items-center gap-2">
        <UploadButton variant="primary" size="md">
          <Upload className="w-3.5 h-3.5" />
          Upload file
        </UploadButton>
        <button onClick={onCreateFolder} className="btn-secondary">
          <FolderPlus className="w-3.5 h-3.5" />
          Create folder
        </button>
      </div>
    </div>
  )
}

function EmptySearch() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-14 h-14 rounded-xl bg-bg-elevated border border-border flex items-center justify-center mb-4">
        <FolderOpen className="w-7 h-7 text-text-muted" />
      </div>
      <h3 className="text-base font-medium text-text mb-1">No files found</h3>
      <p className="text-sm text-text-secondary">Try a different search term.</p>
    </div>
  )
}
