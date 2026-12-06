import { createSlice } from '@reduxjs/toolkit'
import { cancelOrder, createOrder, fetchOrders, updateOrderStatus } from '../thunks/orderThunks'

const orderSlice = createSlice({
  name: 'orders',
  initialState: { items: [], status: 'idle', error: null, createStatus: 'idle' },
  reducers: {
    clearOrderError(state) {
      state.error = null
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || action.error.message
      })
      .addCase(createOrder.pending, (state) => {
        state.createStatus = 'loading'
        state.error = null
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.createStatus = 'succeeded'
        state.items.unshift(action.payload)
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.createStatus = 'failed'
        state.error = action.payload || action.error.message
      })
      .addCase(cancelOrder.fulfilled, (state, action) => {
        state.items = state.items.filter((order) => order._id !== action.payload)
        state.error = null
      })
      .addCase(cancelOrder.rejected, (state, action) => {
        state.error = action.payload || action.error.message
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        state.items = state.items.map((order) =>
          order._id === action.payload._id ? action.payload : order,
        )
        state.error = null
      })
      .addCase(updateOrderStatus.rejected, (state, action) => {
        state.error = action.payload || action.error.message
      })
  },
})

export const { clearOrderError } = orderSlice.actions
export default orderSlice.reducer