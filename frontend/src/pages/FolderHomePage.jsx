import { useState } from 'react'
import { ConfirmDialog } from '../components/common/ConfirmDialog'
import { CreateFolderModal } from '../components/folder/CreateFolderModal'
import { EditFolderModal } from '../components/folder/EditFolderModal'
import { FolderActionMenu } from '../components/folder/FolderActionMenu'

const COVER_PALETTES = [
  ['#b9d9ea', '#2e657d'],
  ['#f1d6bc', '#ad7353'],
  ['#e9c4a8', '#8d5b47'],
  ['#cfbba2', '#7b563e'],
  ['#bfdfd4', '#426c58'],
  ['#e9c696', '#985d38'],
  ['#b9d0d8', '#526d78'],
]

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="5.8" />
      <path d="m15.2 15.2 4.2 4.2" />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

export function FolderHomePage({
  folders,
  isLoggingOut,
  logoutError,
  onLogout,
  isCreatingFolder,
  onCreateFolder,
  onOpenFolder,
  onUpdateFolder,
  onDeleteFolder,
}) {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [openFolderMenuId, setOpenFolderMenuId] = useState(null)
  const [managedFolder, setManagedFolder] = useState(null)
  const [isEditFolderOpen, setIsEditFolderOpen] = useState(false)
  const [isUpdatingFolder, setIsUpdatingFolder] = useState(false)
  const [isDeleteFolderOpen, setIsDeleteFolderOpen] = useState(false)
  const [isDeletingFolder, setIsDeletingFolder] = useState(false)
  const [deleteFolderError, setDeleteFolderError] = useState('')

  function closeFolderEditModal() {
    setIsEditFolderOpen(false)
    setManagedFolder(null)
  }

  async function handleUpdateFolder(name) {
    if (!managedFolder) {
      return
    }

    setIsUpdatingFolder(true)
    try {
      await onUpdateFolder(managedFolder.id, name)
    } finally {
      setIsUpdatingFolder(false)
    }
  }

  async function handleDeleteFolder() {
    if (!managedFolder) {
      return
    }

    setIsDeletingFolder(true)
    setDeleteFolderError('')

    try {
      await onDeleteFolder(managedFolder.id)
      setIsDeleteFolderOpen(false)
      setManagedFolder(null)
    } catch (deleteFailure) {
      setDeleteFolderError(deleteFailure.message)
    } finally {
      setIsDeletingFolder(false)
    }
  }

  return (
    <main className="folder-home-page">
      <header className="site-header">
        <p className="brand">Photorest</p>
        <div className="header-actions">
          <button className="icon-button" type="button" disabled aria-label="사진 검색">
            <SearchIcon />
          </button>
          <button
            className="icon-button add-button"
            type="button"
            aria-label="새 폴더 만들기"
            onClick={() => setIsCreateModalOpen(true)}
          >
            <PlusIcon />
          </button>
          <div className="profile-menu-wrapper">
            <button
              className="profile-placeholder"
              type="button"
              aria-expanded={isProfileMenuOpen}
              aria-label="프로필 메뉴"
              onClick={() => setIsProfileMenuOpen((isOpen) => !isOpen)}
            >
              나
            </button>
            {isProfileMenuOpen && (
              <div className="profile-menu">
                <button type="button" onClick={onLogout} disabled={isLoggingOut}>
                  {isLoggingOut ? '로그아웃 중...' : '로그아웃'}
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {logoutError && <p className="logout-error">{logoutError}</p>}

      <section className="home-hero" aria-labelledby="folder-home-title">
        <h1 id="folder-home-title">좋은 기억을, 더 오래.</h1>
        <p>사진이 가장 빛날 수 있는 공간, Photorest</p>
      </section>

      <section className="folder-section" aria-label="내 폴더">
        <div className="folder-grid">
          {folders.map((folder, index) => {
            const [startColor, endColor] = COVER_PALETTES[index % COVER_PALETTES.length]

            // 버튼 형식으로 변경
            return (
              <article className="folder-card" key={folder.id}>
                <button className="folder-card-link" type="button" onClick={() => onOpenFolder(folder.id)}>
                  <div
                    className="folder-cover"
                    style={{ '--cover-start': startColor, '--cover-end': endColor }}
                    aria-hidden="true"
                  >
                    <span>{folder.name.slice(0, 1)}</span>
                  </div>
                  <h2>{folder.name}</h2>
                  <p>사진 보관함</p>
                </button>
                <FolderActionMenu
                  className="folder-card-menu"
                  isOpen={openFolderMenuId === folder.id}
                  onToggle={() => setOpenFolderMenuId((currentId) => (
                    currentId === folder.id ? null : folder.id
                  ))}
                  onEdit={() => {
                    setOpenFolderMenuId(null)
                    setManagedFolder(folder)
                    setIsEditFolderOpen(true)
                  }}
                  onDelete={() => {
                    setOpenFolderMenuId(null)
                    setDeleteFolderError('')
                    setManagedFolder(folder)
                    setIsDeleteFolderOpen(true)
                  }}
                />
              </article>
            )
          })}
          <button className="new-folder-card" type="button" onClick={() => setIsCreateModalOpen(true)}>
            <PlusIcon />
            <span>새 폴더</span>
          </button>
        </div>
        {folders.length === 0 && (
          <p className="empty-folder-state">
            아직 폴더가 없어요. 첫 번째 폴더를 만들어 보세요.
          </p>
        )}
      </section>

      <CreateFolderModal
        isOpen={isCreateModalOpen}
        isCreating={isCreatingFolder}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={onCreateFolder}
      />

      {isEditFolderOpen && managedFolder && (
        <EditFolderModal
          folder={managedFolder}
          isSaving={isUpdatingFolder}
          onClose={closeFolderEditModal}
          onSave={handleUpdateFolder}
        />
      )}

      <ConfirmDialog
        isOpen={isDeleteFolderOpen}
        isConfirming={isDeletingFolder}
        title="폴더를 삭제할까요?"
        message="사진이 없는 폴더만 삭제할 수 있습니다."
        confirmLabel="삭제"
        error={deleteFolderError}
        onCancel={() => {
          if (!isDeletingFolder) {
            setDeleteFolderError('')
            setIsDeleteFolderOpen(false)
            setManagedFolder(null)
          }
        }}
        onConfirm={handleDeleteFolder}
      />
    </main>
  )
}
