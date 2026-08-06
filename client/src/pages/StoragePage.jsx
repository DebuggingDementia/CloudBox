import { Link } from 'react-router-dom'
import { HardDrive, Image, FileText, Video, Box, ArrowRight } from 'lucide-react'
import { mockStorage } from '../data/mockFiles'
import { formatBytes } from '../utils/formatBytes'

const categoryConfig = [
  { key: 'Images', icon: Image, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  { key: 'Documents', icon: FileText, color: 'text-blue-400', bg: 'bg-blue-500/10' },
  { key: 'Videos', icon: Video, color: 'text-purple-400', bg: 'bg-purple-500/10' },
  { key: 'Other', icon: Box, color: 'text-amber-400', bg: 'bg-amber-500/10' },
]

export default function StoragePage() {
  const { used, total, breakdown } = mockStorage
  const available = total - used
  const pct = Math.min(100, Math.round((used / total) * 100))

  return (
    <div className="p-4 md:p-6 max-w-3xl">
      <h1 className="text-xl font-semibold text-text tracking-tight mb-1">Storage</h1>
      <p className="text-sm text-text-secondary mb-6">Manage your cloud storage usage.</p>

      {/* Overview */}
      <div className="surface bg-bg-elevated p-5 rounded-xl mb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-brand/10 flex items-center justify-center">
              <HardDrive className="w-5 h-5 text-brand" />
            </div>
            <div>
              <p className="text-sm font-medium text-text">Storage used</p>
              <p className="text-xs text-text-muted">{formatBytes(used)} of {formatBytes(total)}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-semibold text-text tabular-nums">{pct}%</p>
          </div>
        </div>

        <div className="h-2.5 bg-bg-hover rounded-full overflow-hidden mb-2">
          <div className="h-full bg-brand rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
        </div>
        <div className="flex items-center justify-between text-xs text-text-muted">
          <span>{formatBytes(used)} used</span>
          <span>{formatBytes(available)} available</span>
        </div>
      </div>

      {/* Breakdown */}
      <div className="surface bg-bg-elevated p-5 rounded-xl mb-4">
        <h2 className="text-sm font-medium text-text mb-4">Breakdown by type</h2>
        <div className="space-y-3">
          {categoryConfig.map((cat) => {
            const value = breakdown[cat.key] || 0
            const catPct = used > 0 ? Math.round((value / used) * 100) : 0
            return (
              <div key={cat.key}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-7 h-7 rounded-md ${cat.bg} flex items-center justify-center`}>
                      <cat.icon className={`w-3.5 h-3.5 ${cat.color}`} />
                    </div>
                    <span className="text-sm text-text">{cat.key}</span>
                  </div>
                  <span className="text-sm text-text-secondary tabular-nums">{formatBytes(value)}</span>
                </div>
                <div className="h-1.5 bg-bg-hover rounded-full overflow-hidden ml-9">
                  <div
                    className={`h-full rounded-full ${cat.color.replace('text-', 'bg-')}`}
                    style={{ width: `${catPct}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Upgrade CTA */}
      <div className="surface bg-bg-elevated p-5 rounded-xl">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-medium text-text mb-1">Need more space?</h3>
            <p className="text-xs text-text-secondary">Upgrade to 100 GB for $1.99/month.</p>
          </div>
          <button className="btn-primary text-sm">
            Upgrade storage
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-6">
        <Link to="/drive" className="text-sm text-text-secondary hover:text-text transition-colors">
          ← Back to drive
        </Link>
      </div>
    </div>
  )
}
