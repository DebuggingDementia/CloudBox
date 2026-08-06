import FileCard from './FileCard'

export default function FileGrid({
  items,
  selectedIds = [],
  onToggleSelect,
  onOpen,
  onAction,
  onToggleStar,
  menuMode = 'default',
}) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
      {items.map((item) => (
        <FileCard
          key={item.id}
          item={item}
          selected={selectedIds.includes(item.id)}
          onToggleSelect={onToggleSelect}
          onOpen={onOpen}
          onAction={onAction}
          onToggleStar={onToggleStar}
          menuMode={menuMode}
        />
      ))}
    </div>
  )
}
