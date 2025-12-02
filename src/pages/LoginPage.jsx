import LoginForm from '../components/LoginForm'

export default function LoginPage() {
  return (
    <div className="container">
      <div className="card">
        {/* Logo que ya tienes en la carpeta public */}
        <img src="/logo.png" alt="RockCenter" className="logo" />

        <h1>RockCenter</h1>
        <p className="subtitle">Inicia sesión para continuar</p>

        <LoginForm />

        <a href="#" className="link">
          ¿Olvidaste tu contraseña?
        </a>
      </div>
    </div>
  )
}
