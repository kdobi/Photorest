import { apiRequest } from './client'

// folderId를 받아서 Spring에 사진 목록을 받고 JSON 응답 반환

export async function getPhotos(folderId) {
  const response = await apiRequest(`/api/folders/${folderId}/photos`)

  if (!response.ok) {
    throw new Error('사진 목록을 불러오지 못했습니다.')
  }

  return response.json()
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