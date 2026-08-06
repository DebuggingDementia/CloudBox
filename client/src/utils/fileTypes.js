import {
  FileText,
  FileImage,
  FileVideo,
  FileAudio,
  FileArchive,
  FileCode,
  FileSpreadsheet,
  FileType,
  File as FileIcon,
} from 'lucide-react'

const typeMap = {
  pdf: { icon: FileText, color: 'text-red-400', bg: 'bg-red-500/10', label: 'PDF' },
  doc: { icon: FileText, color: 'text-blue-400', bg: 'bg-blue-500/10', label: 'DOC' },
  docx: { icon: FileText, color: 'text-blue-400', bg: 'bg-blue-500/10', label: 'DOCX' },
  txt: { icon: FileText, color: 'text-zinc-400', bg: 'bg-zinc-500/10', label: 'TXT' },
  md: { icon: FileText, color: 'text-zinc-400', bg: 'bg-zinc-500/10', label: 'MD' },
  png: { icon: FileImage, color: 'text-emerald-400', bg: 'bg-emerald-500/10', label: 'PNG' },
  jpg: { icon: FileImage, color: 'text-emerald-400', bg: 'bg-emerald-500/10', label: 'JPG' },
  jpeg: { icon: FileImage, color: 'text-emerald-400', bg: 'bg-emerald-500/10', label: 'JPG' },
  gif: { icon: FileImage, color: 'text-emerald-400', bg: 'bg-emerald-500/10', label: 'GIF' },
  webp: { icon: FileImage, color: 'text-emerald-400', bg: 'bg-emerald-500/10', label: 'WEBP' },
  svg: { icon: FileImage, color: 'text-emerald-400', bg: 'bg-emerald-500/10', label: 'SVG' },
  mp4: { icon: FileVideo, color: 'text-purple-400', bg: 'bg-purple-500/10', label: 'MP4' },
  mov: { icon: FileVideo, color: 'text-purple-400', bg: 'bg-purple-500/10', label: 'MOV' },
  webm: { icon: FileVideo, color: 'text-purple-400', bg: 'bg-purple-500/10', label: 'WEBM' },
  mp3: { icon: FileAudio, color: 'text-pink-400', bg: 'bg-pink-500/10', label: 'MP3' },
  wav: { icon: FileAudio, color: 'text-pink-400', bg: 'bg-pink-500/10', label: 'WAV' },
  zip: { icon: FileArchive, color: 'text-amber-400', bg: 'bg-amber-500/10', label: 'ZIP' },
  rar: { icon: FileArchive, color: 'text-amber-400', bg: 'bg-amber-500/10', label: 'RAR' },
  js: { icon: FileCode, color: 'text-yellow-400', bg: 'bg-yellow-500/10', label: 'JS' },
  jsx: { icon: FileCode, color: 'text-yellow-400', bg: 'bg-yellow-500/10', label: 'JSX' },
  ts: { icon: FileCode, color: 'text-blue-400', bg: 'bg-blue-500/10', label: 'TS' },
  tsx: { icon: FileCode, color: 'text-blue-400', bg: 'bg-blue-500/10', label: 'TSX' },
  json: { icon: FileCode, color: 'text-yellow-400', bg: 'bg-yellow-500/10', label: 'JSON' },
  yaml: { icon: FileCode, color: 'text-blue-400', bg: 'bg-blue-500/10', label: 'YAML' },
  yml: { icon: FileCode, color: 'text-blue-400', bg: 'bg-blue-500/10', label: 'YML' },
  html: { icon: FileCode, color: 'text-orange-400', bg: 'bg-orange-500/10', label: 'HTML' },
  css: { icon: FileCode, color: 'text-blue-400', bg: 'bg-blue-500/10', label: 'CSS' },
  xlsx: { icon: FileSpreadsheet, color: 'text-green-400', bg: 'bg-green-500/10', label: 'XLSX' },
  xls: { icon: FileSpreadsheet, color: 'text-green-400', bg: 'bg-green-500/10', label: 'XLS' },
  csv: { icon: FileSpreadsheet, color: 'text-green-400', bg: 'bg-green-500/10', label: 'CSV' },
  fig: { icon: FileType, color: 'text-violet-400', bg: 'bg-violet-500/10', label: 'FIG' },
  default: { icon: FileIcon, color: 'text-zinc-400', bg: 'bg-zinc-500/10', label: 'FILE' },
}

export function getFileType(ext) {
  const key = (ext || '').toLowerCase().replace('.', '')
  return typeMap[key] || typeMap.default
}

export const imageExts = ['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg']
export const textExts = ['txt', 'md', 'json', 'yaml', 'yml', 'js', 'ts', 'jsx', 'tsx', 'html', 'css', 'csv']
export const pdfExts = ['pdf']
export const videoExts = ['mp4', 'mov', 'webm']

export function isImage(ext) { return imageExts.includes((ext || '').toLowerCase().replace('.', '')) }
export function isText(ext) { return textExts.includes((ext || '').toLowerCase().replace('.', '')) }
export function isPdf(ext) { return pdfExts.includes((ext || '').toLowerCase().replace('.', '')) }
export function isVideo(ext) { return videoExts.includes((ext || '').toLowerCase().replace('.', '')) }
export function isPreviewable(ext) { return isImage(ext) || isText(ext) || isPdf(ext) || isVideo(ext) }
