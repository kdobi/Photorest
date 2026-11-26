import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getPhotos, uploadPhotos } from '../api/photos'
import { PhotoGrid } from '../components/photo/PhotoGrid'
import { PhotoUploadButton } from '../components/photo/PhotoUploadButton'

function BackIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m14.5 5-7 7 7 7" />
    </svg>
  )
}

export function FolderDetailPage({ folders }) {
  const { folderId } = useParams()
  const navigate = useNavigate()
  const [photos, setPhotos] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')
  const folder = folders.find((item) => item.id === folderId)

  // 상세 페이지가 열릴 때 API 호출
  useEffect(() => {
    let isMounted = true

    async function loadPhotos() {
      setStatus('loading')
      setError('')

      try {
        const loadedPhotos = await getPhotos(folderId)
        if (isMounted) {
          setPhotos(loadedPhotos)
          setStatus('ready')
        }
      } catch (loadError) {
        if (isMounted) {
          setError(loadError.message)
          setStatus('error')
        }
      }
    }

    loadPhotos()

    return () => {
      isMounted = false
    }
  }, [folderId])

  async function handleUpload(files) {
    setIsUploading(true)
    setUploadError('')

    try {
      const uploadedPhotos = await uploadPhotos(folderId, files)
      setPhotos((currentPhotos) => [...uploadedPhotos, ...currentPhotos])
    } catch (uploadFailure) {
      setUploadError(uploadFailure.message)
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <main className="folder-detail-page">
      <header className="detail-header">
        <button className="back-button" type="button" onClick={() => navigate('/')}>
          <BackIcon />
          <span>내 폴더</span>
        </button>
        <p className="brand">Photorest</p>
      </header>

      <section className="photo-detail-heading" aria-labelledby="folder-detail-title">
        <div>
          <p>내 사진 보관함</p>
          <h1 id="folder-detail-title">{folder?.name ?? '폴더'}</h1>
          {status === 'ready' && <span>{photos.length}장의 사진</span>}
        </div>
        <PhotoUploadButton isUploading={isUploading} onUpload={handleUpload} />
      </section>

      {uploadError && <p className="upload-error" role="alert">{uploadError}</p>}
      {status === 'loading' && <p className="photo-message">사진을 불러오는 중이에요.</p>}
      {status === 'error' && <p className="photo-message photo-error">{error}</p>}
      {status === 'ready' && <PhotoGrid photos={photos} />}
    </main>
  )
}
