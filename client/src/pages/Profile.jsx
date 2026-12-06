import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import api, { getErrorMessage } from '../api/axiosInstance'
import { clearAuth, updateCurrentUser } from '../redux/slices/authSlice'

const blankAddress = { street: '', city: '', state: '', postalCode: '', country: '' }

const Profile = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const currentUser = useSelector((state) => state.auth.user)
  const [form, setForm] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    address: { ...blankAddress, ...currentUser?.address },
  })
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  useEffect(() => {
    api.get('/users/me')
      .then(({ data }) => {
        dispatch(updateCurrentUser(data.user))
        setForm({
          name: data.user.name || '',
          phone: data.user.phone || '',
          address: { ...blankAddress, ...data.user.address },
        })
      })
      .catch((error) => {
        setStatus('failed')
        setMessage(getErrorMessage(error, 'Could not load your profile.'))
      })
  }, [dispatch])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('loading')
    setMessage('')
    try {
      const { data } = await api.patch('/users/me', form)
      dispatch(updateCurrentUser(data.user))
      try {
        window.localStorage.setItem('northstar_user', JSON.stringify(data.user))
      } catch (storageError) {
        console.error('Could not persist the updated profile:', storageError)
      }
      setStatus('succeeded')
      setMessage(data.message)
    } catch (error) {
      setStatus('failed')
      setMessage(getErrorMessage(error, 'Could not update your profile.'))
    }
  }

  const handleDelete = async (event) => {
    event.preventDefault()
    setStatus('loading')
    setMessage('')
    try {
      await api.delete('/users/me', { data: { password } })
      window.localStorage.removeItem('northstar_token')
      window.localStorage.removeItem('northstar_user')
      dispatch(clearAuth())
      navigate('/', { replace: true })
    } catch (error) {
      setStatus('failed')
      setMessage(getErrorMessage(error, 'Could not delete your account.'))
    }
  }

  const updateAddress = (event) => {
    setForm((current) => ({
      ...current,
      address: { ...current.address, [event.target.name]: event.target.value },
    }))
  }

  return (
    <main className="page-width profile-page">
      <div className="page-title"><span className="eyebrow">Your Northstar</span><h1>Your profile</h1><p>Keep your details close and checkout simple.</p></div>
      <div className="profile-layout">
        <section className="profile-panel">
          <div className="profile-heading"><span className="avatar avatar-large">{currentUser?.name?.slice(0, 1).toUpperCase() || 'U'}</span><div><h2>Account details</h2><p>{currentUser?.email}</p></div></div>
          {message && <div className={`notice ${status === 'succeeded' ? 'notice-success' : 'notice-error'}`} role={status === 'succeeded' ? 'status' : 'alert'}>{message}</div>}
          <form className="form-stack" onSubmit={handleSubmit}>
            <label className="form-field"><span>Full name</span><input required maxLength="100" autoComplete="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
            <label className="form-field"><span>Phone</span><input type="tel" maxLength="30" autoComplete="tel" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} /></label>
            <h3 className="form-section-title">Delivery address</h3>
            <label className="form-field"><span>Street</span><input name="street" autoComplete="street-address" maxLength="160" value={form.address.street} onChange={updateAddress} /></label>
            <div className="form-row">
              <label className="form-field"><span>City</span><input name="city" autoComplete="address-level2" maxLength="80" value={form.address.city} onChange={updateAddress} /></label>
              <label className="form-field"><span>State / region</span><input name="state" autoComplete="address-level1" maxLength="80" value={form.address.state} onChange={updateAddress} /></label>
            </div>
            <div className="form-row">
              <label className="form-field"><span>Postal code</span><input name="postalCode" autoComplete="postal-code" maxLength="20" value={form.address.postalCode} onChange={updateAddress} /></label>
              <label className="form-field"><span>Country</span><input name="country" autoComplete="country-name" maxLength="80" value={form.address.country} onChange={updateAddress} /></label>
            </div>
            <button className="button button-dark" type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Saving…' : 'Save changes'}</button>
          </form>
        </section>
        <aside className="profile-danger-panel">
          <span className="eyebrow">Account settings</span>
          <h2>Close your account</h2>
          <p>Deleting your account is permanent. Your existing order records are retained for store records.</p>
          <form className="form-stack" onSubmit={handleDelete}>
            <label className="form-field"><span>Confirm with your password</span><input required type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} /></label>
            <button className="button button-danger" type="submit" disabled={status === 'loading'}>Delete account</button>
          </form>
        </aside>
      </div>
    </main>
  )
}

export default Profile
