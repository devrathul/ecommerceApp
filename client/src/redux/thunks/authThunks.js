import { createAsyncThunk } from '@reduxjs/toolkit'
import api, { getErrorMessage } from '../../api/axiosInstance'

const saveSession = (token, user) => {
  try {
    window.localStorage.setItem('northstar_token', token)
    window.localStorage.setItem('northstar_user', JSON.stringify(user))
  } catch (error) {
    console.error('Could not persist the signed-in session:', error)
  }
}

export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/auth/login', credentials)
      if (!data?.token || !data?.user) {
        throw new Error('Login API returned an unexpected response. Check VITE_API_BASE_URL and the backend deployment.')
      }
      saveSession(data.token, data.user)
      return data
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Unable to sign in.'))
    }
  },
)

export const registerUser = createAsyncThunk(
  'auth/register',
  async (details, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/auth/register', details)
      return data
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Unable to create your account.'))
    }
  },
)

export const fetchCurrentUser = createAsyncThunk(
  'auth/currentUser',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/auth/me')
      if (!data?.user) {
        throw new Error('Authentication API returned an unexpected response. Check VITE_API_BASE_URL and the backend deployment.')
      }
      try {
        window.localStorage.setItem('northstar_user', JSON.stringify(data.user))
      } catch (error) {
        console.error('Could not persist the user profile:', error)
      }
      return data.user
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Could not verify your session.'))
    }
  },
)