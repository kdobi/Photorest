import { apiRequest } from './client'

export async function logout() {
  const response = await apiRequest('/api/auth/logout', {
    method: 'POST',
  })

  if (!response.ok) {
    throw new Error('로그아웃에 실패했습니다.')
  }
}
