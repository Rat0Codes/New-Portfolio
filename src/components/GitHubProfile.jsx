import { useEffect, useState } from 'react'

const GITHUB_USER = 'Rat0Codes'
const PROFILE_URL = `https://github.com/${GITHUB_USER}`
const API_URL = `https://api.github.com/users/${GITHUB_USER}`

export default function GitHubProfile() {
  const [profile, setProfile] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const controller = new AbortController()

    async function loadProfile() {
      try {
        const response = await fetch(API_URL, {
          headers: { Accept: 'application/vnd.github+json' },
          signal: controller.signal,
        })

        if (!response.ok) throw new Error(`GitHub respondeu com status ${response.status}`)

        const data = await response.json()
        if (!data.login || typeof data.public_repos !== 'number') {
          throw new Error('Resposta inesperada do GitHub')
        }

        if (controller.signal.aborted) return
        setProfile(data)
        setStatus('success')
      } catch (error) {
        if (error.name !== 'AbortError') setStatus('error')
      }
    }

    loadProfile()
    return () => controller.abort()
  }, [])

  return (
    <div className="github-profile" aria-live="polite">
      {status === 'loading' && (
        <p className="github-profile-message">Carregando perfil público do GitHub...</p>
      )}

      {status === 'error' && (
        <p className="github-profile-message">
          Não foi possível carregar os dados agora.{' '}
          <a href={PROFILE_URL} target="_blank" rel="noopener noreferrer">Abrir GitHub</a>
        </p>
      )}

      {status === 'success' && (
        <>
          {profile.avatar_url && (
            <img className="github-profile-avatar" src={profile.avatar_url} alt="" loading="lazy" />
          )}
          <div className="github-profile-details">
            <span className="github-profile-kicker">PERFIL PÚBLICO · GITHUB</span>
            <strong>{profile.name || profile.login}</strong>
            <p>
              @{profile.login} · {profile.public_repos}{' '}
              {profile.public_repos === 1 ? 'repositório público' : 'repositórios públicos'}
            </p>
          </div>
        </>
      )}
    </div>
  )
}
