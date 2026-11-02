import { useEffect, useState } from 'react'
import { logout } from './api/auth'
import { getFolders } from './api/folders'
import { FolderHomePage } from './pages/FolderHomePage'
import { LoginPage } from './pages/LoginPage'
import './styles/app.css'

function App() {
  const [status, setStatus] = useState('loading')
  const [folders, setFolders] = useState([])
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [logoutError, setLogoutError] = useState('')

  useEffect(() => {
    async function loadFolders() {
      try {
        const loadedFolders = await getFolders()
        setFolders(loadedFolders)
        setStatus('authenticated')
      } catch {
        setStatus('unauthenticated')
      }
    }

    loadFolders()
  }, [])

  async function handleLogout() {
    setIsLoggingOut(true)
    setLogoutError('')

    try {
      await logout()
      setFolders([])
      setStatus('unauthenticated')
    } catch {
      setLogoutError('로그아웃에 실패했습니다. 잠시 후 다시 시도해 주세요.')
    } finally {
      setIsLoggingOut(false)
    }
  }

  if (status === 'loading') {
    return <main className="app-loading">Photorest를 준비하고 있어요.</main>
  }

  if (status === 'authenticated') {
    return (
      <FolderHomePage
        folders={folders}
        isLoggingOut={isLoggingOut}
        logoutError={logoutError}
        onLogout={handleLogout}
      />
    )
  }

  return <LoginPage />
}

export default App
