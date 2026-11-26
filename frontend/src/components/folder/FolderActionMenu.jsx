function MoreIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="5" cy="12" r="1.4" />
      <circle cx="12" cy="12" r="1.4" />
      <circle cx="19" cy="12" r="1.4" />
    </svg>
  )
}

export function FolderActionMenu({ className = '', isOpen, onToggle, onEdit, onDelete }) {
  return (
    <div className={`folder-action-menu ${className}`.trim()}>
      <button
        className="folder-menu-button"
        type="button"
        aria-label="폴더 관리 메뉴"
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        <MoreIcon />
      </button>
      {isOpen && (
        <div className="folder-menu-list">
          <button type="button" onClick={onEdit}>이름 변경</button>
          <button type="button" className="folder-delete-menu-item" onClick={onDelete}>폴더 삭제</button>
        </div>
      )}
    </div>
  )
}
