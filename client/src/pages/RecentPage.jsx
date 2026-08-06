import { useMemo, useState } from 'react'
import { Clock } from 'lucide-react'
import { useFileActions } from '../hooks/useFileActions'
import { useToast } from '../context/ToastContext'
import * as fileService from '../services/fileService'
import * as folderService from '../services/folderService'
import { useEffect } from 'react'
import DriveToolbar from '../components/files/DriveToolbar'
import FileTable from '../components/files/FileTable'
import FileGrid from '../components/files/FileGrid'
import RenameModal from '../components/common/RenameModal'
import ConfirmDialog from '../components/common/ConfirmDialog'
import FilePreview from '../components/files/FilePreview'
import { FileTableSkeleton, FileGridSkeleton } from '../components/common/Skeleton'

export default function RecentPage() {
  const { toast } = useToast()
  const [view, setView] = useState('list')
  const [sortBy, setSortBy] = useState('modified-desc')
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedIds, setSelectedIds] = useState([])

  const actions = useFileActions({ onReload: load, toast })

  useEffect(() => {
    load()
  }, [])

  async function load() {
    setLoading(true)
    const [files, folders] = await Promise.all([
      fileService.listFiles({ parentId: null, trashed: false }),
      folderService.listFolders({ parentId: null, trashed: false }),
    ])
    const combined = [...files, ...folders].sort(
      (a, b) => new Date(b.modifiedAt) - new Date(a.modifiedAt),
    )
    setItems(combined.slice(0, 12))
    setLoading(false)
  }

  const filtered = useMemo(() => {
    const sorted = [...items]
    switch (sortBy) {
      case 'name-asc': return sorted.sort((a, b) => a.name.localeCompare(b.name))
      case 'name-desc': return sorted.sort((a, b) => b.name.localeCompare(a.name))
      case 'modified-desc': return sorted.sort((a, b) => new Date(b.modifiedAt) - new Date(a.modifiedAt))
      case 'modified-asc': return sorted.sort((a, b) => new Date(a.modifiedAt) - new Date(b.modifiedAt))
      default: return sorted
    }
  }, [items, sortBy])

  const toggleSelect = (item) => {
    setSelectedIds((prev) =>
      prev.includes(item.id) ? prev.filter((id) => id !== item.id) : [...prev, item.id],
    )
  }

  const selectedItems = items.filter((i) => selectedIds.includes(i.id))

  return (
    <div className="p-4 md:p-6">
      <DriveToolbar
        title="Recent"
        onSort={setSortBy}
        sortBy={sortBy}
        view={view}
        onViewChange={setView}
        selectedItems={selectedItems}
        onClearSelection={() => setSelectedIds([])}
        onAction={actions.handleAction}
        showNewFolder={false}
        showUpload={false}
      />

      {loading ? (
        view === 'list' ? <FileTableSkeleton /> : <FileGridSkeleton />
      ) : filtered.length === 0 ? (
        <EmptyState />
      ) : view === 'list' ? (
        <FileTable
          items={filtered}
          selectedIds={selectedIds}
          onToggleSelect={toggleSelect}
          onOpen={(item) => item.type === 'file' && actions.setPreviewItem(item)}
          onAction={actions.handleAction}
          onToggleStar={(item) => actions.handleAction('star', item)}
        />
      ) : (
        <FileGrid
          items={filtered}
          selectedIds={selectedIds}
          onToggleSelect={toggleSelect}
          onOpen={(item) => item.type === 'file' && actions.setPreviewItem(item)}
          onAction={actions.handleAction}
          onToggleStar={(item) => actions.handleAction('star', item)}
        />
      )}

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
        message={`"${actions.confirmState.items[0]?.name}" will be moved to Trash.`}
        confirmLabel="Move to trash"
      />
      <FilePreview
        item={actions.previewItem}
        onClose={() => actions.setPreviewItem(null)}
        onDownload={(item) => actions.handleAction('download', item)}
      />
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-14 h-14 rounded-xl bg-bg-elevated border border-border flex items-center justify-center mb-4">
        <Clock className="w-7 h-7 text-text-muted" />
      </div>
      <h3 className="text-base font-medium text-text mb-1">No recent items</h3>
      <p className="text-sm text-text-secondary">Files you open will appear here.</p>
    </div>
  )
}
