import { useCallback, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import { UploadProvider } from '../../context/UploadContext'
import { SearchProvider } from '../../context/SearchContext'

const breadcrumbMap = {
  '/drive': [{ label: 'My Drive' }],
  '/recent': [{ label: 'Recent' }],
  '/starred': [{ label: 'Starred' }],
  '/shared': [{ label: 'Shared' }],
  '/trash': [{ label: 'Trash' }],
  '/storage': [{ label: 'Storage' }],
}

export default function DriveLayout() {
  const [mobileSidebar, setMobileSidebar] = useState(false)
  const location = useLocation()

  const toggleSidebar = useCallback(() => setMobileSidebar((o) => !o), [])

  const breadcrumbs = breadcrumbMap[location.pathname] || [{ label: 'My Drive' }]

  return (
    <UploadProvider>
      <SearchProvider>
        <div className="flex min-h-screen bg-bg">
          <Sidebar
            onNewClick={() => setMobileSidebar(false)}
            mobileOpen={mobileSidebar}
            onCloseMobile={() => setMobileSidebar(false)}
          />
          <div className="flex-1 flex flex-col min-w-0">
            <Topbar breadcrumbs={breadcrumbs} onToggleSidebar={toggleSidebar} />
            <main className="flex-1 min-w-0">
              <Outlet />
            </main>
          </div>
        </div>
      </SearchProvider>
    </UploadProvider>
  )
}
