import { createAsyncThunk } from '@reduxjs/toolkit'
import api, { getErrorMessage } from '../../api/axiosInstance'

export const fetchProducts = createAsyncThunk(
  'products/list',
  async (params = {}, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/products', { params })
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
      return data.recommendations
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Could not load recommendations.'))
    }
  },
)