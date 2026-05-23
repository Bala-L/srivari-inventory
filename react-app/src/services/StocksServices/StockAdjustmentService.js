import api from '../../api'

// GET ITEMS
export const getItems = async () => {
  const res = await api.get('/api/items/getall')
  return res.data
}

// GET WAREHOUSES
export const getWarehouses = async () => {
  const res = await api.get('/api/warehouses')
  return res.data
}

// GET STOCKS
export const getStocks = async () => {
  const res = await api.get('/api/stocks')
  return res.data
}

// ADJUST STOCK
export const adjustStock = async (stockId, newQty) => {
  const res = await api.put(`/api/stocks/${stockId}/adjust`, {
    newQuantity: newQty
  })
  return res.data
}