import api from './api'
import { mockItems } from '../data/mockFiles'

// Mock file operations. Real endpoints:
//   POST   /api/files/upload-url
//   POST   /api/files/complete
//   PATCH  /api/files/:id
//   DELETE /api/files/:id
//   GET    /api/files/:id/download

const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms))

export async function listFiles({ parentId = null, trashed = false } = {}) {
  await delay()
  return mockItems.filter(
    (i) => i.type === 'file' && i.parentId === parentId && i.trashed === trashed,
  )
}

export async function renameFile(id, name) {
  await delay(150)
  const item = mockItems.find((i) => i.id === id)
  if (!item) throw { message: 'File not found' }
  item.name = name
  item.modifiedAt = new Date()
  return { ...item }
}

export async function moveFile(id, parentId) {
  await delay(150)
  const item = mockItems.find((i) => i.id === id)
  if (!item) throw { message: 'File not found' }
  item.parentId = parentId
  item.modifiedAt = new Date()
  return { ...item }
}

export async function trashFile(id) {
  await delay(150)
  const item = mockItems.find((i) => i.id === id)
  if (!item) throw { message: 'File not found' }
  item.trashed = true
  return { ...item }
}

export async function restoreFile(id) {
  await delay(150)
  const item = mockItems.find((i) => i.id === id)
  if (!item) throw { message: 'File not found' }
  item.trashed = false
  return { ...item }
}

export async function deleteFilePermanently(id) {
  await delay(150)
  const idx = mockItems.findIndex((i) => i.id === id)
  if (idx === -1) throw { message: 'File not found' }
  mockItems.splice(idx, 1)
  return { id }
}

export async function toggleStar(id) {
  await delay(100)
  const item = mockItems.find((i) => i.id === id)
  if (!item) throw { message: 'File not found' }
  item.starred = !item.starred
  return { ...item }
}

export async function makeCopy(id) {
  await delay(200)
  const item = mockItems.find((i) => i.id === id)
  if (!item) throw { message: 'File not found' }
  const copy = { ...item, id: `local-copy-${Date.now()}`, name: `${item.name} (copy)`, modifiedAt: new Date() }
  mockItems.push(copy)
  return copy
}

export async function searchFiles(query) {
  await delay(120)
  const q = query.trim().toLowerCase()
  if (!q) return []
  return mockItems.filter((i) => !i.trashed && i.name.toLowerCase().includes(q))
}

// Real implementations (ready to switch on):
export const realListFiles = (params) => api.get('/files', { params }).then((r) => r.data)
export const realRenameFile = (id, name) => api.patch(`/files/${id}`, { name }).then((r) => r.data)
export const realMoveFile = (id, parentId) => api.patch(`/files/${id}`, { parentId }).then((r) => r.data)
export const realDeleteFile = (id) => api.delete(`/files/${id}`).then((r) => r.data)
export const realDownloadUrl = (id) => api.get(`/files/${id}/download`).then((r) => r.data)
export const realSearchFiles = (q) => api.get('/search', { params: { q } }).then((r) => r.data)
