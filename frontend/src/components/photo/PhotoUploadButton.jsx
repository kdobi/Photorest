import { useRef } from 'react'

function UploadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 15V4m0 0L7.8 8.2M12 4l4.2 4.2M5 15.5v2.2c0 .7.6 1.3 1.3 1.3h11.4c.7 0 1.3-.6 1.3-1.3v-2.2" />
    </svg>
  )
}

export function PhotoUploadButton({ isUploading, onUpload }) {
  const inputRef = useRef(null)

  async function handleFilesChange(event) {
    const files = Array.from(event.target.files ?? [])
    event.target.value = ''

    if (files.length > 0) {
      await onUpload(files)
    }
  }

  return (
    <>
      <input
        ref={inputRef}
        className="file-input"
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        multiple
        onChange={handleFilesChange}
        disabled={isUploading}
      />
      <button
        className="photo-upload-button"
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={isUploading}
      >
        <UploadIcon />
        <span>{isUploading ? '업로드 중...' : '사진 추가'}</span>
      </button>
    </>
  )
}
