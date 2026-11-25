import { useState } from 'react'
import { CreateFolderModal } from '../components/folder/CreateFolderModal'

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
}) {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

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
              <button
                className="folder-card"
                key={folder.id}
                type="button"
                onClick={() => onOpenFolder(folder.id)}
              >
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
    </main>
  )
}
