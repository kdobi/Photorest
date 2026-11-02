import { startKakaoLogin } from '../api/client'

export function LoginPage() {
  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <p className="brand">Photorest</p>
        <span className="brand-mark" aria-hidden="true">◌</span>
        <h1 id="login-title">좋은 기억을, 더 오래.</h1>
        <p className="description">사진이 가장 빛날 수 있는 공간, Photorest</p>
        <button className="kakao-login-button" type="button" onClick={startKakaoLogin}>
          카카오로 시작하기
        </button>
      </section>
    </main>
  )
}
