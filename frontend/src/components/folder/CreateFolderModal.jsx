import { useState } from 'react'

export function CreateFolderModal({ isOpen, isCreating, onClose, onCreate }) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  if (!isOpen) {
    return null
  }

  function handleClose() {
    if (isCreating) {
      return
    }

    setName('')
    setError('')
    onClose()
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const trimmedName = name.trim()
    if (!trimmedName) {
      setError('폴더 이름을 입력해 주세요.')
      return
    }

    setError('')

    try {
      await onCreate(trimmedName)
      handleClose()
    } catch (creationError) {
      setError(creationError.message)
    }
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={handleClose}>
      <section
        className="create-folder-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-folder-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <h2 id="create-folder-title">새 폴더 만들기</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="folder-name">폴더 이름</label>
          <input
            id="folder-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="예: 여행"
            maxLength={100}
            autoFocus
            disabled={isCreating}
          />
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="modal-actions">
            <button type="button" className="secondary-button" onClick={handleClose} disabled={isCreating}>
              취소
            </button>
            <button type="submit" className="primary-button" disabled={isCreating}>
              {isCreating ? '만드는 중...' : '만들기'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
