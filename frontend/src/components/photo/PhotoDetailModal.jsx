import { useState } from 'react'
import { apiUrl } from '../../api/client'
import { ConfirmDialog } from '../common/ConfirmDialog'

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  )
}

export function PhotoDetailModal({ photo, isDeleting, deleteError, onClose, onDelete }) {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)

  if (!photo) {
    return null
  }

  function closeModal() {
    if (!isDeleting) {
      setIsConfirmOpen(false)
      onClose()
    }
  }

  return (
    <div className="photo-modal-backdrop" role="presentation" onMouseDown={closeModal}>
      <section
        className="photo-detail-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="photo-detail-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="modal-close-button" type="button" aria-label="사진 상세 닫기" onClick={closeModal}>
          <CloseIcon />
        </button>
        <img src={apiUrl(`/api/photos/${photo.id}/file`)} alt={photo.originalFilename} />
        <div className="photo-detail-info">
          <h2 id="photo-detail-title">{photo.originalFilename}</h2>
          <p>{new Date(photo.uploadedAt).toLocaleDateString('ko-KR')} 업로드</p>
          {deleteError && <p className="delete-error" role="alert">{deleteError}</p>}
          <button className="delete-photo-button" type="button" onClick={() => setIsConfirmOpen(true)}>
            사진 삭제
          </button>
        </div>
      </section>


      <ConfirmDialog
        isOpen={isConfirmOpen}
        isConfirming={isDeleting}
        title="사진을 삭제할까요?"
        message="삭제한 사진은 복구할 수 없습니다."
        confirmLabel="삭제"
        onCancel={() => setIsConfirmOpen(false)}
        onConfirm={onDelete}
      />
    </div>
  )
}

// ‼️  ⬆️삭제 전 확인 창 -> 현재 바로 삭제구조 ( 휴지통 없음 ) 나중에 수정 가능