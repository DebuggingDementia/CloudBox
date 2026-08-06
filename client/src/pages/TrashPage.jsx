import { useEffect, useMemo, useState } from 'react'
import { Trash2, RotateCcw } from 'lucide-react'
import { useToast } from '../context/ToastContext'
import * as fileService from '../services/fileService'
import * as folderService from '../services/folderService'
import DriveToolbar from '../components/files/DriveToolbar'
import FileTable from '../components/files/FileTable'
import FileGrid from '../components/files/FileGrid'
import ConfirmDialog from '../components/common/ConfirmDialog'
import { FileTableSkeleton, FileGridSkeleton } from '../components/common/Skeleton'

export default function TrashPage() {
  const { toast } = useToast()
  const [view, setView] = useState('list')
  const [sortBy, setSortBy] = useState('modified-desc')
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedIds, setSelectedIds] = useState([])
  const [confirmState, setConfirmState] = useState({ open: false, items: [] })
  const [confirmLoading, setConfirmLoading] = useState(false)

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    const [files, folders] = await Promise.all([
      fileService.listFiles({ parentId: null, trashed: true }),
      folderService.listFolders({ parentId: null, trashed: true }),
    ])
    setItems([...files, ...folders])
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

  const handleRestore = async (item) => {
    try {
      if (item.type === 'folder') await folderService.restoreFolder(item.id)
      else await fileService.restoreFile(item.id)
      toast(`"${item.name}" restored`, 'success')
      load()
    } catch {
      toast('Could not restore item', 'error')
    }
  }

  const handleDelete = (item) => setConfirmState({ open: true, items: [item] })

  const confirmDelete = async () => {
    setConfirmLoading(true)
    try {
      await Promise.all(
        confirmState.items.map((item) =>
          item.type === 'folder'
            ? folderService.deleteFolderPermanently(item.id)
            : fileService.deleteFilePermanently(item.id),
        ),
      )
      toast('Item permanently deleted', 'success')
      setConfirmState({ open: false, items: [] })
      setSelectedIds([])
      load()
    } catch {
      toast('Could not delete item', 'error')
    } finally {
      setConfirmLoading(false)
    }
  }

  const handleAction = (action, item) => {
    if (action === 'restore') handleRestore(item)
    if (action === 'delete') handleDelete(item)
  }

  return (
    <div className="p-4 md:p-6">
      <DriveToolbar
        title="Trash"
        onSort={setSortBy}
        sortBy={sortBy}
        view={view}
        onViewChange={setView}
        selectedItems={selectedItems}
        onClearSelection={() => setSelectedIds([])}
        onAction={handleAction}
        showNewFolder={false}
        showUpload={false}
      />

      {loading ? (
        view === 'list' ? <FileTableSkeleton /> : <FileGridSkeleton />
      ) : filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          <div className="flex items-center gap-2 mb-3 px-1">
            <p className="text-xs text-text-muted">
              Items in trash are permanently deleted after 30 days.
            </p>
          </div>
          {view === 'list' ? (
            <FileTable
              items={filtered}
              selectedIds={selectedIds}
              onToggleSelect={toggleSelect}
              onOpen={() => {}}
              onAction={handleAction}
              onToggleStar={() => {}}
              menuMode="trash"
            />
          ) : (
            <FileGrid
              items={filtered}
              selectedIds={selectedIds}
              onToggleSelect={toggleSelect}
              onOpen={() => {}}
              onAction={handleAction}
              onToggleStar={() => {}}
              menuMode="trash"
            />
          )}
        </>
      )}

      <ConfirmDialog
        open={confirmState.open}
        onClose={() => setConfirmState({ open: false, items: [] })}
        onConfirm={confirmDelete}
        loading={confirmLoading}
        title="Delete permanently?"
        message={`"${confirmState.items[0]?.name}" will be permanently deleted. This action cannot be undone.`}
        confirmLabel="Delete forever"
      />
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-14 h-14 rounded-xl bg-bg-elevated border border-border flex items-center justify-center mb-4">
        <Trash2 className="w-7 h-7 text-text-muted" />
      </div>
      <h3 className="text-base font-medium text-text mb-1">Trash is empty</h3>
      <p className="text-sm text-text-secondary">Deleted items will appear here.</p>
    </div>
  )
}
