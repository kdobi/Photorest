import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import { logout } from './api/auth'
import { createFolder, deleteFolder, getFolders, updateFolder } from './api/folders'
import { FolderHomePage } from './pages/FolderHomePage'
import { FolderDetailPage } from './pages/FolderDetailPage'
import { LoginPage } from './pages/LoginPage'
import './styles/app.css'

function App() {
  const navigate = useNavigate()
  const [status, setStatus] = useState('loading')
  const [folders, setFolders] = useState([])
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [logoutError, setLogoutError] = useState('')
  const [isCreatingFolder, setIsCreatingFolder] = useState(false)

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

  // 모달에서 받은 이름을 API에게 전달
  async function handleCreateFolder(name) {
    setIsCreatingFolder(true)

    try {  // 스프링이 반환한 새 FolderResponse 받기
      const createdFolder = await createFolder(name)
      // 이게 실행되면 React가 화면을 자동으로 다시 그림
      // 기존 folers 배열 앞에 새 폴더 추가
      setFolders((currentFolders) => [createdFolder, ...currentFolders])
    } finally {
      setIsCreatingFolder(false)
    }
  }

  async function handleUpdateFolder(folderId, name) {
    const updatedFolder = await updateFolder(folderId, name)
    setFolders((currentFolders) => currentFolders.map((folder) => (
      folder.id === updatedFolder.id ? updatedFolder : folder
    )))
  }

  async function handleDeleteFolder(folderId) {
    await deleteFolder(folderId)
    setFolders((currentFolders) => currentFolders.filter((folder) => folder.id !== folderId))
  }

  if (status === 'loading') {
    return <main className="app-loading">Photorest를 준비하고 있어요.</main>
  }

  if (status === 'authenticated') {
    return (
      <Routes>
        <Route
          path="/"
          element={(
            <FolderHomePage
              folders={folders}
              isLoggingOut={isLoggingOut}
              logoutError={logoutError}
              onLogout={handleLogout}
              isCreatingFolder={isCreatingFolder}
              onCreateFolder={handleCreateFolder}                    // 폴더 상세로 이동
              onOpenFolder={(folderId) => navigate(`/folders/${folderId}`)}
              onUpdateFolder={handleUpdateFolder}
              onDeleteFolder={handleDeleteFolder}
            />
          )}
        />
        <Route
          path="/folders/:folderId"
          element={(
            <FolderDetailPage
              folders={folders}
            />
          )}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    )
  }

  return <LoginPage />
}

export default App
