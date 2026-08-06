import { useCallback, useEffect, useState } from 'react'
import * as fileService from '../services/fileService'
import * as folderService from '../services/folderService'

// Shared hook for listing + managing items in a drive view. Centralizes
// selection, loading, and CRUD dispatch so pages stay thin.
export function useDriveItems({ filter, parentId = null } = {}) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedIds, setSelectedIds] = useState([])
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [files, folders] = await Promise.all([
        fileService.listFiles({ parentId, trashed: false }),
        folderService.listFolders({ parentId, trashed: false }),
      ])
      let combined = [...folders, ...files]
      if (filter) combined = filter(combined)
      setItems(combined)
    } catch (e) {
      setError(e.message || 'Failed to load')
    } finally {
      setLoading(false)
    }
  }, [parentId, filter])

  useEffect(() => {
    load()
  }, [load])

  const toggleSelect = useCallback((item) => {
    setSelectedIds((prev) =>
      prev.includes(item.id) ? prev.filter((id) => id !== item.id) : [...prev, item.id],
    )
  }, [])

  const clearSelection = useCallback(() => setSelectedIds([]), [])

  const selectAll = useCallback((allItems) => setSelectedIds(allItems.map((i) => i.id)), [])

  const selectedItems = items.filter((i) => selectedIds.includes(i.id))

  return {
    items,
    loading,
    error,
    selectedIds,
    selectedItems,
    toggleSelect,
    clearSelection,
    selectAll,
    reload: load,
  }
}
