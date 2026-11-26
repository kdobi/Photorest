// 포토 디테일 모달과 연결된 부분 

export function ConfirmDialog({
  isOpen,
  isConfirming,
  title,
  message,
  confirmLabel,
  error,
  onCancel,
  onConfirm,
}) {
  if (!isOpen) {
    return null
  }

  return (
    <div className="confirm-backdrop" role="presentation" onMouseDown={(event) => event.stopPropagation()}>
      <section className="confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title">
        <h2 id="confirm-title">{title}</h2>
        <p>{message}</p>
        {error && <p className="confirm-error" role="alert">{error}</p>}
        <div className="confirm-actions">
          <button type="button" className="secondary-button" onClick={onCancel} disabled={isConfirming}>
            취소
          </button>
          <button type="button" className="danger-button" onClick={onConfirm} disabled={isConfirming}>
            {isConfirming ? '삭제 중...' : confirmLabel}
          </button>
        </div>
      </section>
    </div>
  )
}
