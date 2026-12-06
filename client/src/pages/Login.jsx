import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { clearAuthError, clearRegistrationMessage } from '../redux/slices/authSlice'
import { loginUser, registerUser } from '../redux/thunks/authThunks'

const Login = () => {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { status, error, registrationMessage, token } = useSelector((state) => state.auth)
  const isRegister = mode === 'register'
  const returnTo = location.state?.from?.pathname || '/'

  useEffect(() => {
    if (token) navigate(returnTo, { replace: true })
  }, [token, navigate, returnTo])

  const changeMode = (nextMode) => {
    setMode(nextMode)
    dispatch(clearAuthError())
    dispatch(clearRegistrationMessage())
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isRegister) {
      const result = await dispatch(registerUser({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      }))
      if (registerUser.fulfilled.match(result)) {
        setMode('login')
        setForm((current) => ({ ...current, password: '' }))
      }
      return
    }

    const result = await dispatch(loginUser({ email: form.email.trim(), password: form.password }))
    if (loginUser.fulfilled.match(result)) {
      navigate(returnTo, { replace: true })
    }
  }

  return (
    <main className="auth-page page-width">
      <section className="auth-card">
        <div className="auth-aside">
          <span className="eyebrow">Welcome to Northstar</span>
          <h1>{isRegister ? 'Make room for good things.' : 'Good to have you back.'}</h1>
          <p>{isRegister ? 'Create an account to keep your orders and favourites together.' : 'Sign in to pick up right where you left off.'}</p>
          <span className="auth-aside-art" aria-hidden="true">✳</span>
        </div>
        <div className="auth-form-side">
          <div className="auth-tabs" role="tablist" aria-label="Account options">
            <button type="button" role="tab" aria-selected={!isRegister} className={!isRegister ? 'active' : ''} onClick={() => changeMode('login')}>Sign in</button>
            <button type="button" role="tab" aria-selected={isRegister} className={isRegister ? 'active' : ''} onClick={() => changeMode('register')}>Create account</button>
          </div>
          <h2>{isRegister ? 'Create your account' : 'Sign in to your account'}</h2>
          <p className="form-intro">A few details and you’re all set.</p>

          {registrationMessage && <div className="notice notice-success" role="status">{registrationMessage} You can sign in now.</div>}
          {error && <div className="notice notice-error" role="alert">{error}</div>}

          <form className="form-stack" onSubmit={handleSubmit}>
            {isRegister && (
              <label className="form-field">
                <span>Your name</span>
                <input required autoComplete="name" maxLength="100" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
              </label>
            )}
            <label className="form-field">
              <span>Email address</span>
              <input required type="email" autoComplete="email" maxLength="254" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
            </label>
            <label className="form-field">
              <span>Password</span>
              <input required type="password" autoComplete={isRegister ? 'new-password' : 'current-password'} minLength={isRegister ? 8 : undefined} maxLength={72} value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
              {isRegister && <small>Use at least 8 characters (up to 72 bytes).</small>}
            </label>
            <button className="button button-dark button-wide" type="submit" disabled={status === 'loading'}>
              {status === 'loading' ? 'One moment…' : isRegister ? 'Create account' : 'Sign in'}
            </button>
          </form>
          <p className="auth-footnote">By continuing, you agree to shop thoughtfully.</p>
          <Link className="auth-back-link" to="/">← Back to the collection</Link>
        </div>
      </section>
    </main>
  )
}

export default Login