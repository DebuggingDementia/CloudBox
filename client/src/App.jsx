import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ToastProvider } from './context/ToastContext'
import { SearchProvider } from './context/SearchContext'
import DriveLayout from './components/layout/DriveLayout'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DrivePage from './pages/DrivePage'
import RecentPage from './pages/RecentPage'
import StarredPage from './pages/StarredPage'
import SharedPage from './pages/SharedPage'
import TrashPage from './pages/TrashPage'
import StoragePage from './pages/StoragePage'

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return null
  if (!user) return <Navigate to="/login" replace />
  return children
}

function FolderRouteWrapper() {
  const { folderId } = useParams()
  return <DrivePage parentId={folderId} title="Folder" breadcrumbs={[{ label: 'My Drive', to: '/drive' }, { label: 'Folder' }]} />
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        element={
          <ProtectedRoute>
            <DriveLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/drive" element={<DrivePage />} />
        <Route path="/drive/folder/:folderId" element={<FolderRouteWrapper />} />
        <Route path="/recent" element={<RecentPage />} />
        <Route path="/starred" element={<StarredPage />} />
        <Route path="/shared" element={<SharedPage />} />
        <Route path="/trash" element={<TrashPage />} />
        <Route path="/storage" element={<StoragePage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <AppRoutes />
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
