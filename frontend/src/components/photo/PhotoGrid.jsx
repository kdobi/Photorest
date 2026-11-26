import { PhotoCard } from './PhotoCard'

export function PhotoGrid({ photos, onSelectPhoto }) {
  if (photos.length === 0) {
    return (
      <div className="empty-photo-state">
        <p>아직 사진이 없어요.</p>
        <span>사진 추가 버튼을 눌러 추억을 보관해 보세요.</span>
      </div>
    )
  }

  return (
    <div className="photo-grid">
      {photos.map((photo) => (
        <PhotoCard key={photo.id} photo={photo} onSelect={onSelectPhoto} />
      ))}
    </div>
  )
}
