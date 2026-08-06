// Mock file/folder data. Shape mirrors the future API resources so the
// service layer can swap mock data for real responses with minimal change.

let idCounter = 100

const nextId = () => `local-${++idCounter}`

const now = Date.now()
const days = (n) => new Date(now - n * 86400000)
const hours = (n) => new Date(now - n * 3600000)

export const mockItems = [
  // Folders
  { id: nextId(), type: 'folder', name: 'Projects', parentId: null, ownerId: 'me', modifiedAt: days(1), size: null, starred: false, trashed: false, shared: false },
  { id: nextId(), type: 'folder', name: 'Documents', parentId: null, ownerId: 'me', modifiedAt: days(3), size: null, starred: true, trashed: false, shared: false },
  { id: nextId(), type: 'folder', name: 'Photos', parentId: null, ownerId: 'me', modifiedAt: days(6), size: null, starred: false, trashed: false, shared: true },

  // Files in root
  { id: nextId(), type: 'file', name: 'Resume.pdf', ext: 'pdf', parentId: null, ownerId: 'me', modifiedAt: hours(5), size: 2516582, starred: false, trashed: false, shared: false },
  { id: nextId(), type: 'file', name: 'architecture.png', ext: 'png', parentId: null, ownerId: 'me', modifiedAt: days(2), size: 5033164, starred: false, trashed: false, shared: false },
  { id: nextId(), type: 'file', name: 'cloudbox-design.fig', ext: 'fig', parentId: null, ownerId: 'me', modifiedAt: days(4), size: 12666880, starred: true, trashed: false, shared: false },
  { id: nextId(), type: 'file', name: 'notes.txt', ext: 'txt', parentId: null, ownerId: 'me', modifiedAt: hours(2), size: 18432, starred: false, trashed: false, shared: false },
  { id: nextId(), type: 'file', name: 'budget-2025.xlsx', ext: 'xlsx', parentId: null, ownerId: 'me', modifiedAt: days(8), size: 184320, starred: false, trashed: false, shared: false },
  { id: nextId(), type: 'file', name: 'onboarding.mp4', ext: 'mp4', parentId: null, ownerId: 'me', modifiedAt: days(12), size: 41943040, starred: false, trashed: false, shared: true },

  // Files inside Projects folder
  { id: nextId(), type: 'file', name: 'roadmap.md', ext: 'md', parentId: 'local-1', ownerId: 'me', modifiedAt: hours(8), size: 12288, starred: false, trashed: false, shared: false },
  { id: nextId(), type: 'file', name: 'api-spec.yaml', ext: 'yaml', parentId: 'local-1', ownerId: 'me', modifiedAt: days(2), size: 32768, starred: false, trashed: false, shared: false },
  { id: nextId(), type: 'folder', name: 'Designs', parentId: 'local-1', ownerId: 'me', modifiedAt: days(5), size: null, starred: false, trashed: false, shared: false },

  // Files inside Documents folder
  { id: nextId(), type: 'file', name: 'contract.pdf', ext: 'pdf', parentId: 'local-2', ownerId: 'me', modifiedAt: days(10), size: 524288, starred: false, trashed: false, shared: false },
  { id: nextId(), type: 'file', name: 'invoice-q3.pdf', ext: 'pdf', parentId: 'local-2', ownerId: 'me', modifiedAt: days(14), size: 737280, starred: false, trashed: false, shared: false },

  // Files inside Photos folder
  { id: nextId(), type: 'file', name: 'sunset.jpg', ext: 'jpg', parentId: 'local-3', ownerId: 'me', modifiedAt: days(7), size: 3145728, starred: true, trashed: false, shared: false },
  { id: nextId(), type: 'file', name: 'mountain.jpg', ext: 'jpg', parentId: 'local-3', ownerId: 'me', modifiedAt: days(9), size: 4718592, starred: false, trashed: false, shared: false },

  // Trashed items
  { id: nextId(), type: 'file', name: 'old-draft.docx', ext: 'docx', parentId: null, ownerId: 'me', modifiedAt: days(30), size: 102400, starred: false, trashed: true, shared: false },
  { id: nextId(), type: 'folder', name: 'Archive', parentId: null, ownerId: 'me', modifiedAt: days(45), size: null, starred: false, trashed: true, shared: false },
]

// Storage breakdown (bytes)
export const mockStorage = {
  used: 44040192, // ~42 MB
  total: 104857600, // 100 MB
  breakdown: {
    Images: 18874368, // 18 MB
    Documents: 15728640, // 15 MB
    Videos: 4194304, // 4 MB
    Other: 5242880, // 5 MB
  },
}

export const mockUser = {
  id: 'local-user',
  name: 'Alex Morgan',
  email: 'alex@cloudbox.app',
  initials: 'AM',
}
