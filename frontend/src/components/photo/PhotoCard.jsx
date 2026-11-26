import { apiUrl } from '../../api/client'

export function PhotoCard({ photo, onSelect }) {
  return (
    <button className="photo-card" type="button" onClick={() => onSelect(photo)}>
      <img
        src={apiUrl(`/api/photos/${photo.id}/file`)}
        alt={photo.originalFilename}
        loading="lazy"
      />
      <span title={photo.originalFilename}>{photo.originalFilename}</span>
    </button>
  )
}
