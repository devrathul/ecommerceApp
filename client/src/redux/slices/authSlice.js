import { createSlice } from '@reduxjs/toolkit'
import { fetchCurrentUser, loginUser, registerUser } from '../thunks/authThunks'

const readStoredUser = () => {
  try {
    return JSON.parse(window.localStorage.getItem('northstar_user') || 'null')
  } catch (error) {
    console.error('Could not read the saved user profile:', error)
    return null
  }
}

const initialState = {
  token: window.localStorage.getItem('northstar_token'),
  user: readStoredUser(),
  status: 'idle',
  error: null,
  registrationMessage: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuth(state) {
      state.token = null
      state.user = null
      state.status = 'idle'
      state.error = null
      state.registrationMessage = null
    },
    clearAuthError(state) {
      state.error = null
    },
    updateCurrentUser(state, action) {
      state.user = action.payload
    },
    clearRegistrationMessage(state) {
      state.registrationMessage = null
    },
  },
  extraReducers(builder) {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.token = action.payload.token
        state.user = action.payload.user
        state.status = 'succeeded'
        state.error = null
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || action.error.message
      })
      .addCase(registerUser.pending, (state) => {
        state.status = 'loading'
        state.error = null
        state.registrationMessage = null
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.registrationMessage = action.payload.message
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || action.error.message
      })
      .addCase(fetchCurrentUser.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.user = action.payload
        state.status = 'succeeded'
      })
      .addCase(fetchCurrentUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || action.error.message
      })
  },
})

export const {
  clearAuth,
  clearAuthError,
  clearRegistrationMessage,
  updateCurrentUser,
} = authSlice.actions
export default authSlice.reducer