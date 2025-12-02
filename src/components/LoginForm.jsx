 import { useState } from 'react'

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      alert('Login simulado → ' + email)
      setLoading(false)
    }, 1200)
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <input type="email" placeholder="Correo electrónico" value={email} onChange={(e) => setEmail(e.target.value)} required className="input" />
      <input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} required className="input" />
      <button type="submit" disabled={loading} className="button">
        {loading ? 'Entrando...' : 'Iniciar sesión'}
      </button>
    </form>
  )
}
