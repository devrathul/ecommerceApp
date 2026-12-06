import { createSlice } from '@reduxjs/toolkit'
import { fetchProductById, fetchProducts, fetchRecommendations } from '../thunks/productThunks'

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    categories: [],
    selected: null,
    recommendations: [],
    pagination: { page: 1, limit: 12, total: 0, pages: 0 },
    listStatus: 'idle',
    detailStatus: 'idle',
    error: null,
    detailError: null,
  },
  reducers: {
    clearSelectedProduct(state) {
      state.selected = null
      state.detailStatus = 'idle'
      state.detailError = null
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.listStatus = 'loading'
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        if (!Array.isArray(action.payload?.products)) {
          state.listStatus = 'failed'
          state.error = 'Products API returned an unexpected response. Check VITE_API_BASE_URL and the backend deployment.'
          return
        }

        state.listStatus = 'succeeded'
        state.items = action.payload.products
        state.categories = [...new Set([
          ...(Array.isArray(state.categories) ? state.categories : []),
          ...action.payload.products.map((product) => product.category).filter(Boolean),
        ])].sort()
        state.pagination = action.payload.pagination || state.pagination
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.listStatus = 'failed'
        state.error = action.payload || action.error.message
      })
      .addCase(fetchProductById.pending, (state) => {
        state.detailStatus = 'loading'
        state.detailError = null
        state.selected = null
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded'
        state.selected = action.payload
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.detailStatus = 'failed'
        state.detailError = action.payload || action.error.message
      })
      .addCase(fetchRecommendations.fulfilled, (state, action) => {
        state.recommendations = action.payload
      })
      .addCase(fetchRecommendations.rejected, (state, action) => {
        state.error = action.payload || action.error.message
      })
  },
})

export const { clearSelectedProduct } = productSlice.actions
export default productSlice.reducer