import { NavLink, useNavigate } from 'react-router-dom'
import {
  HardDrive,
  Clock,
  Star,
  Share2,
  Trash2,
  Settings,
  HelpCircle,
  Plus,
  Cloud,
  ChevronRight,
} from 'lucide-react'
import { mockStorage } from '../../data/mockFiles'
import { formatBytes } from '../../utils/formatBytes'

const navItems = [
  { to: '/drive', label: 'My Drive', icon: HardDrive },
  { to: '/recent', label: 'Recent', icon: Clock },
  { to: '/starred', label: 'Starred', icon: Star },
  { to: '/shared', label: 'Shared', icon: Share2 },
  { to: '/trash', label: 'Trash', icon: Trash2 },
]

export default function Sidebar({ onNewClick, mobileOpen, onCloseMobile }) {
  const navigate = useNavigate()
  const used = mockStorage.used
  const total = mockStorage.total
  const pct = Math.min(100, Math.round((used / total) * 100))

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden animate-fade-in"
          onClick={onCloseMobile}
        />
      )}
      <aside
        className={`fixed md:sticky top-0 left-0 z-40 h-screen w-[240px] shrink-0 bg-bg-sidebar border-r border-border flex flex-col transition-transform duration-200 md:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-border-subtle">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-brand/15 flex items-center justify-center">
              <Cloud className="w-4 h-4 text-brand" />
            </div>
            <span className="text-[15px] font-semibold tracking-tight text-text">CloudBox</span>
          </div>
        </div>

        {/* New button */}
        <div className="px-3 pt-3">
          <button
            onClick={onNewClick}
            className="w-full btn-primary justify-start px-3 py-2"
          >
            <Plus className="w-4 h-4" />
            New
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 pt-4 overflow-y-auto">
          <ul className="space-y-0.5">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={onCloseMobile}
                  className={({ isActive }) =>
                    `nav-item ${isActive ? 'nav-item-active' : 'nav-item-default'}`
                  }
                >
                  <item.icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Storage */}
        <div className="px-3 pb-2">
          <button
            onClick={() => {
              navigate('/storage')
              onCloseMobile?.()
            }}
            className="w-full text-left surface-hover rounded-lg p-3 group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-text-secondary">Storage</span>
              <ChevronRight className="w-3 h-3 text-text-muted group-hover:text-text-secondary transition-colors" />
            </div>
            <div className="h-1.5 bg-bg-hover rounded-full overflow-hidden mb-2">
              <div
                className="h-full bg-brand rounded-full transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="text-2xs text-text-muted">
              {formatBytes(used)} of {formatBytes(total)} used
            </p>
          </button>
          <button className="w-full mt-2 btn-ghost justify-start text-xs text-text-secondary hover:text-text px-3">
            Upgrade storage
          </button>
        </div>

        {/* Bottom */}
        <div className="px-3 py-3 border-t border-border-subtle">
          <ul className="space-y-0.5">
            <li>
              <button className="w-full nav-item nav-item-default">
                <Settings className="w-4 h-4" />
                <span>Settings</span>
              </button>
            </li>
            <li>
              <button className="w-full nav-item nav-item-default">
                <HelpCircle className="w-4 h-4" />
                <span>Help</span>
              </button>
            </li>
          </ul>
        </div>
      </aside>
    </>
  )
}
