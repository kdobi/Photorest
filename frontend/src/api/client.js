const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080'

export function apiUrl(path) {
  return `${API_BASE_URL}${path}`
}

export function startKakaoLogin() {
  window.location.assign(apiUrl('/oauth2/authorization/kakao'))
}

export async function apiRequest(path, options = {}) {
  return fetch(apiUrl(path), {
    credentials: 'include',
    ...options,
  })
}
