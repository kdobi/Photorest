import { useState } from 'react'

export function EditFolderModal({ folder, isSaving, onClose, onSave }) {
  const [name, setName] = useState(folder.name)
  const [error, setError] = useState('')

  function handleClose() {
    if (!isSaving) {
      onClose()
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const trimmedName = name.trim()

    if (!trimmedName) {
      setError('폴더 이름을 입력해 주세요.')
      return
    }

    if (trimmedName === folder.name) {
      handleClose()
      return
    }

    setError('')

    try {
      await onSave(trimmedName)
      onClose()
    } catch (saveFailure) {
      setError(saveFailure.message)
    }
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={handleClose}>
      <section
        className="create-folder-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-folder-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <h2 id="edit-folder-title">폴더 이름 변경</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="edit-folder-name">폴더 이름</label>
          <input
            id="edit-folder-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={100}
            autoFocus
            disabled={isSaving}
          />
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="modal-actions">
            <button type="button" className="secondary-button" onClick={handleClose} disabled={isSaving}>
              취소
            </button>
            <button type="submit" className="primary-button" disabled={isSaving}>
              {isSaving ? '저장 중...' : '저장'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
