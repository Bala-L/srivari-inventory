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

// CREATE STOCK
export const createStock = async (data) => {
  const res = await api.post('/api/stocks/create', data)
  return res.data
}