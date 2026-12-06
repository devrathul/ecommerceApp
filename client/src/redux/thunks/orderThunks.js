import { createAsyncThunk } from '@reduxjs/toolkit'
import api, { getErrorMessage } from '../../api/axiosInstance'

export const fetchOrders = createAsyncThunk(
  'orders/list',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/orders')
      if (!Array.isArray(data?.orders)) {
        throw new Error('Orders API returned an unexpected response. Check VITE_API_BASE_URL and the backend deployment.')
      }
      return data.orders
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Could not load your orders.'))
    }
  },
)

export const createOrder = createAsyncThunk(
  'orders/create',
  async (orderDetails, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/orders', orderDetails)
      if (!data?.order || typeof data.order !== 'object') {
        throw new Error('Orders API returned an unexpected response.')
      }
      return data.order
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Could not place your order.'))
    }
  },
)

export const cancelOrder = createAsyncThunk(
  'orders/cancel',
  async (orderId, { rejectWithValue }) => {
    try {
      await api.delete(`/orders/${orderId}`)
      return orderId
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Could not cancel this order.'))
    }
  },
)

export const updateOrderStatus = createAsyncThunk(
  'orders/updateStatus',
  async ({ orderId, status }, { rejectWithValue }) => {
    try {
      const { data } = await api.patch(`/orders/${orderId}/status`, { status })
      return data.order
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Could not update this order.'))
    }
  },
)