import { apiRequest } from './client'

export async function getFolders() {
  const response = await apiRequest('/api/folders')

  if (!response.ok) {
    throw new Error('폴더 목록을 불러오지 못했습니다.')
  }

  return response.json()
}
