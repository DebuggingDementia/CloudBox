export function formatBytes(bytes, decimals = 1) {
  if (bytes === 0 || bytes == null) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(k)), sizes.length - 1)
  const value = bytes / Math.pow(k, i)
  const dm = i === 0 ? 0 : decimals
  return `${parseFloat(value.toFixed(dm))} ${sizes[i]}`
}
