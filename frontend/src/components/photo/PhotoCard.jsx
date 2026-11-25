import { apiUrl } from '../../api/client'

export function PhotoCard({ photo }) {
  return (
    <article className="photo-card">
      <img
        src={apiUrl(`/api/photos/${photo.id}/file`)}
        alt={photo.originalFilename}
        loading="lazy"
      />
      <p title={photo.originalFilename}>{photo.originalFilename}</p>
    </article>
  )
}
