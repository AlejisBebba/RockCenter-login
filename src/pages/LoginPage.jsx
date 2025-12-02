import LoginForm from '../components/LoginForm'

export default function LoginPage() {
  return (
    <div className="container">
      <div className="card">
        <h1>RockCenter</h1>
        <p className="subtitle">Inicia sesión para continuar</p>
        <LoginForm />
        <a href="#" className="link">¿Olvidaste tu contraseña?</a>
      </div>
    </div>
  )
}
