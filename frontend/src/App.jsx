import { useEffect, useState } from 'react'
import { getFolders } from './api/folders'
import { FolderHomePage } from './pages/FolderHomePage'
import { LoginPage } from './pages/LoginPage'
import './styles/app.css'

function App() {
  const [status, setStatus] = useState('loading')
  const [folders, setFolders] = useState([])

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

  if (status === 'loading') {
    return <main className="app-loading">Photorest를 준비하고 있어요.</main>
  }

  if (status === 'authenticated') {
    return <FolderHomePage folders={folders} />
  }

  return <LoginPage />
}

export default App
