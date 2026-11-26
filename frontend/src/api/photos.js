import { apiRequest } from './client'

// folderId를 받아서 Spring에 사진 목록을 받고 JSON 응답 반환

export async function getPhotos(folderId) {
  const response = await apiRequest(`/api/folders/${folderId}/photos`)

  if (!response.ok) {
    throw new Error('사진 목록을 불러오지 못했습니다.')
  }

  return response.json()
}

  // 업로드 API 함수 추가 -> formDate를 사용 (JSON이 아닌 실제 바이너리 파일)
export async function uploadPhotos(folderId, files) {
  const formData = new FormData()
  files.forEach((file) => formData.append('files', file))

  const response = await apiRequest(`/api/folders/${folderId}/photos`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => null)
    throw new Error(error?.message ?? '사진 업로드에 실패했습니다.')
  }

  return response.json()
}

export async function deletePhoto(photoId) {
  const response = await apiRequest(`/api/photos/${photoId}`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    const error = await response.json().catch(() => null)
    throw new Error(error?.message ?? '사진 삭제에 실패했습니다.')
  }
}

/*
‼️ 이때 storageKey는 없음
[
  {
    "id": "photo-uuid-1",
    "folderId": "abc",
    "originalFilename": "santorini.jpg",
    "contentType": "image/jpeg",
    "fileSize": 2481201,
    "uploadedAt": "2026-11-25T..."
  }
]
*/
