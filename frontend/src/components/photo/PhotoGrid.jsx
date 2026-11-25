import { PhotoCard } from './PhotoCard'

export function PhotoGrid({ photos }) {
  if (photos.length === 0) {
    return (
      <div className="empty-photo-state">
        <p>아직 사진이 없어요.</p>
        <span>사진 업로드 기능은 다음 단계에서 연결합니다.</span>
      </div>
    )
  }

  return (
    <div className="photo-grid">
      {photos.map((photo) => <PhotoCard key={photo.id} photo={photo} />)}
    </div>
  )
}
