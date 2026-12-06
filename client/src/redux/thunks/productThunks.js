import { createAsyncThunk } from '@reduxjs/toolkit'
import api, { getErrorMessage } from '../../api/axiosInstance'

export const fetchProducts = createAsyncThunk(
  'products/list',
  async (params = {}, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/products', { params })
      if (!Array.isArray(data?.products) || !data.pagination) {
        throw new Error('Products API returned an unexpected response. Check VITE_API_BASE_URL and the backend deployment.')
      }
      return data
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Could not load products.'))
    }
  },
)

export const fetchProductById = createAsyncThunk(
  'products/detail',
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await api.get(`/products/${id}`)
      if (!data?.product || typeof data.product !== 'object') {
        throw new Error('Product API returned an unexpected response. Check VITE_API_BASE_URL and the backend deployment.')
      }
      return data.product
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Could not load this product.'))
    }
  },
)

export const fetchRecommendations = createAsyncThunk(
  'products/recommendations',
  async (params = {}, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/analytics/recommendations', { params })
      if (!Array.isArray(data?.recommendations)) {
        throw new Error('Recommendations API returned an unexpected response. Check VITE_API_BASE_URL and the backend deployment.')
      }
      return data.recommendations
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Could not load recommendations.'))
    }
  },
)