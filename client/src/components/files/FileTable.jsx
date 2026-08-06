import { useState, useRef } from 'react'
import FileRow from './FileRow'
import FileContextMenu from './FileContextMenu'

const columns = [
  { key: 'name', label: 'Name', className: 'flex-1' },
  { key: 'owner', label: 'Owner', className: 'w-[120px] hidden sm:block' },
  { key: 'modified', label: 'Last modified', className: 'w-[140px] hidden sm:block' },
  { key: 'size', label: 'File size', className: 'w-[90px] hidden sm:block' },
  { key: 'actions', label: '', className: 'w-[40px]' },
]

export default function FileTable({
  items,
  selectedIds = [],
  onToggleSelect,
  onOpen,
  onAction,
  onToggleStar,
  onContextMenu,
  menuMode = 'default',
}) {
  const [menu, setMenu] = useState(null)
  const tableRef = useRef(null)

  const handleContextMenu = (e, item) => {
    e.preventDefault()
    e.stopPropagation()
    setMenu({ x: e.clientX, y: e.clientY, item })
    onContextMenu?.(item)
  }

  const handleAction = (action, item) => {
    onAction?.(action, item)
  }

  return (
    <>
      <div
        ref={tableRef}
        className="surface overflow-hidden"
        onContextMenu={(e) => {
          if (e.target === tableRef.current || e.target.parentElement === tableRef.current) {
            e.preventDefault()
          }
        }}
      >
        {/* Header */}
        <div className="grid grid-cols-[1fr_120px_140px_90px_40px] gap-4 px-4 py-2.5 border-b border-border-subtle text-xs font-medium text-text-muted bg-bg-secondary/50">
          <div>Name</div>
          <div className="hidden sm:block">Owner</div>
          <div className="hidden sm:block">Last modified</div>
          <div className="hidden sm:block">File size</div>
          <div />
        </div>

        {/* Rows */}
        <div>
          {items.map((item) => (
            <div
              key={item.id}
              onContextMenu={(e) => handleContextMenu(e, item)}
            >
              <FileRow
                item={item}
                selected={selectedIds.includes(item.id)}
                onToggleSelect={onToggleSelect}
                onOpen={onOpen}
                onAction={onAction}
                onToggleStar={onToggleStar}
                menuMode={menuMode}
              />
            </div>
          ))}
        </div>
      </div>

      <FileContextMenu
        position={menu ? { x: menu.x, y: menu.y } : null}
        item={menu?.item}
        onAction={handleAction}
        onClose={() => setMenu(null)}
      />
    </>
  )
}
