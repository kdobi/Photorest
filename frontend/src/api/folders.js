import { apiRequest } from './client'

export async function getFolders() {
  const response = await apiRequest('/api/folders')

  if (!response.ok) {
    throw new Error('폴더 목록을 불러오지 못했습니다.')
  }

  return response.json()
}

// 이 이름으로 폴더 하나 생성 -> API 호출  ( 백엔드와 통신 )
export async function createFolder(name) {
  const response = await apiRequest('/api/folders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name }),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => null)
    throw new Error(error?.message ?? '폴더 생성에 실패했습니다.')
  }

  return response.json()
}

export async function updateFolder(folderId, name) {
  const response = await apiRequest(`/api/folders/${folderId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name }),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => null)
    throw new Error(error?.detail ?? error?.message ?? (
      response.status === 409
        ? '같은 이름의 폴더가 이미 있습니다.'
        : '폴더 이름 변경에 실패했습니다.'
    ))
  }

  return response.json()
}

export async function deleteFolder(folderId) {
  const response = await apiRequest(`/api/folders/${folderId}`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    const error = await response.json().catch(() => null)
    throw new Error(error?.detail ?? error?.message ?? (
      response.status === 409
        ? '사진이 있는 폴더는 삭제할 수 없습니다.'
        : '폴더 삭제에 실패했습니다.'
    ))
  }
}
