import { useEffect, useRef } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import {
  Search,
  Bell,
  HelpCircle,
  Menu,
  ChevronRight,
  User,
  Settings,
  LogOut,
  Home,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useSearch } from '../../context/SearchContext'
import Dropdown, { DropdownItem, DropdownSeparator } from '../common/Dropdown'

export default function Topbar({ breadcrumbs = [], onToggleSidebar }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useAuth()
  const { query, setQuery, clear } = useSearch()
  const inputRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    clear()
  }, [location.pathname, clear])

  return (
    <header className="h-16 sticky top-0 z-20 bg-bg/80 backdrop-blur-md border-b border-border flex items-center gap-3 px-4 md:px-6">
      <button
        onClick={onToggleSidebar}
        className="md:hidden btn-ghost p-1.5"
        aria-label="Toggle sidebar"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Breadcrumbs */}
      <nav className="hidden sm:flex items-center gap-1 text-sm min-w-0" aria-label="Breadcrumb">
        {breadcrumbs.map((crumb, i) => {
          const isLast = i === breadcrumbs.length - 1
          return (
            <span key={i} className="flex items-center min-w-0">
              {i > 0 && <ChevronRight className="w-3.5 h-3.5 text-text-muted mx-0.5 shrink-0" />}
              {crumb.to && !isLast ? (
                <Link
                  to={crumb.to}
                  className="text-text-secondary hover:text-text transition-colors truncate max-w-[140px]"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-text font-medium truncate max-w-[160px]">{crumb.label}</span>
              )}
            </span>
          )
        })}
      </nav>

      {/* Search */}
      <div className="flex-1 max-w-xl mx-auto sm:ml-auto sm:mr-0">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search files and folders"
            className="w-full bg-bg-elevated border border-border rounded-lg pl-9 pr-16 py-2 text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
            aria-label="Search files and folders"
          />
          <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-0.5 px-1.5 py-0.5 text-2xs text-text-muted bg-bg-hover border border-border rounded text-[10px] font-medium">
            ⌘ K
          </kbd>
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-0.5 shrink-0">
        <button className="btn-ghost p-2" aria-label="Notifications">
          <Bell className="w-4 h-4" />
        </button>
        <button className="btn-ghost p-2" aria-label="Help">
          <HelpCircle className="w-4 h-4" />
        </button>
        <Dropdown
          align="right"
          trigger={
            <button className="ml-1 flex items-center gap-2 rounded-full hover:bg-bg-hover p-0.5 pr-1.5 transition-colors" aria-label="Account menu">
              <div className="w-7 h-7 rounded-full bg-brand/20 border border-brand/30 flex items-center justify-center text-xs font-semibold text-brand">
                {user?.initials || 'U'}
              </div>
              <span className="hidden lg:block text-sm text-text-secondary">{user?.name?.split(' ')[0]}</span>
            </button>
          }
        >
          {({ close }) => (
            <>
              <div className="px-3 py-2.5 border-b border-border-subtle mb-1">
                <p className="text-sm font-medium text-text truncate">{user?.name}</p>
                <p className="text-xs text-text-muted truncate">{user?.email}</p>
              </div>
              <DropdownItem icon={User} onClick={close}>Account</DropdownItem>
              <DropdownItem icon={Settings} onClick={close}>Settings</DropdownItem>
              <DropdownSeparator />
              <DropdownItem icon={Home} onClick={() => { close(); navigate('/') }}>Back to home</DropdownItem>
              <DropdownItem icon={LogOut} danger onClick={() => { close(); logout(); navigate('/login') }}>
                Sign out
              </DropdownItem>
            </>
          )}
        </Dropdown>
      </div>
    </header>
  )
}
