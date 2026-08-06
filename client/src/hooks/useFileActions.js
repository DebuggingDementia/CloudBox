import { useState } from 'react'
import * as fileService from '../services/fileService'
import * as folderService from '../services/folderService'

// Shared action handler for file/folder operations. Returns state for the
// confirm dialog and rename modal so pages don't duplicate this logic.
export function useFileActions({ onReload, toast }) {
  const [confirmState, setConfirmState] = useState({ open: false, items: [] })
  const [renameState, setRenameState] = useState({ open: false, item: null })
  const [previewItem, setPreviewItem] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleAction = async (action, item) => {
    switch (action) {
      case 'preview':
        setPreviewItem(item)
        break
      case 'download':
        toast?.(`Downloading "${item.name}"…`, 'info')
        break
      case 'rename':
        setRenameState({ open: true, item })
        break
      case 'move':
        toast?.(`Move "${item.name}" — folder picker coming soon`, 'info')
        break
      case 'copy':
        try {
          await fileService.makeCopy(item.id)
          toast?.(`Copy of "${item.name}" created`, 'success')
          onReload?.()
        } catch {
          toast?.('Could not copy file', 'error')
        }
        break
      case 'delete':
        setConfirmState({ open: true, items: [item] })
        break
      case 'star':
        try {
          if (item.type === 'file') await fileService.toggleStar(item.id)
          onReload?.()
        } catch {
          toast?.('Could not update star', 'error')
        }
        break
      default:
        break
    }
  }

  const confirmDelete = async () => {
    setLoading(true)
    try {
      await Promise.all(
        confirmState.items.map((item) =>
          item.type === 'folder'
            ? folderService.trashFolder(item.id)
            : fileService.trashFile(item.id),
        ),
      )
      toast?.(
        confirmState.items.length === 1
          ? `"${confirmState.items[0].name}" moved to trash`
          : `${confirmState.items.length} items moved to trash`,
        'success',
      )
      setConfirmState({ open: false, items: [] })
      onReload?.()
    } catch {
      toast?.('Could not delete item', 'error')
    } finally {
      setLoading(false)
    }
  }

  const confirmRename = async (newName) => {
    const { item } = renameState
    if (!item) return
    try {
      if (item.type === 'folder') await folderService.renameFolder(item.id, newName)
      else await fileService.renameFile(item.id, newName)
      toast?.(`Renamed to "${newName}"`, 'success')
      setRenameState({ open: false, item: null })
      onReload?.()
    } catch {
      toast?.('Could not rename', 'error')
    }
  }

  return {
    handleAction,
    confirmState,
    setConfirmState,
    confirmDelete,
    renameState,
    setRenameState,
    confirmRename,
    previewItem,
    setPreviewItem,
    loading,
  }
}
