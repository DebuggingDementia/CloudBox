import api from './api'
import { mockItems } from '../data/mockFiles'

// Mock folder operations. Real endpoints:
//   POST   /api/folders
//   PATCH  /api/folders/:id
//   DELETE /api/folders/:id

const delay = (ms = 200) => new Promise((r) => setTimeout(r, ms))

export async function listFolders({ parentId = null, trashed = false } = {}) {
  await delay()
  return mockItems.filter(
    (i) => i.type === 'folder' && i.parentId === parentId && i.trashed === trashed,
  )
}

export async function listAllFolders() {
  await delay(100)
  return mockItems.filter((i) => i.type === 'folder' && !i.trashed)
}

export async function createFolder(name, parentId = null) {
  await delay(200)
  const folder = {
    id: `local-${Date.now()}`,
    type: 'folder',
    name,
    parentId,
    ownerId: 'me',
    modifiedAt: new Date(),
    size: null,
    starred: false,
    trashed: false,
    shared: false,
  }
  mockItems.push(folder)
  return folder
}

export async function renameFolder(id, name) {
  await delay(150)
  const item = mockItems.find((i) => i.id === id)
  if (!item) throw { message: 'Folder not found' }
  item.name = name
  item.modifiedAt = new Date()
  return { ...item }
}

export async function moveFolder(id, parentId) {
  await delay(150)
  const item = mockItems.find((i) => i.id === id)
  if (!item) throw { message: 'Folder not found' }
  item.parentId = parentId
  item.modifiedAt = new Date()
  return { ...item }
}

export async function trashFolder(id) {
  await delay(150)
  const item = mockItems.find((i) => i.id === id)
  if (!item) throw { message: 'Folder not found' }
  item.trashed = true
  return { ...item }
}

export async function restoreFolder(id) {
  await delay(150)
  const item = mockItems.find((i) => i.id === id)
  if (!item) throw { message: 'Folder not found' }
  item.trashed = false
  return { ...item }
}

export async function deleteFolderPermanently(id) {
  await delay(150)
  const idx = mockItems.findIndex((i) => i.id === id)
  if (idx === -1) throw { message: 'Folder not found' }
  mockItems.splice(idx, 1)
  return { id }
}

// Real implementations (ready to switch on):
export const realCreateFolder = (data) => api.post('/folders', data).then((r) => r.data)
export const realRenameFolder = (id, name) => api.patch(`/folders/${id}`, { name }).then((r) => r.data)
export const realDeleteFolder = (id) => api.delete(`/folders/${id}`).then((r) => r.data)
