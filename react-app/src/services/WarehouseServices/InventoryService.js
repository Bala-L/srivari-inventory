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

// GET COUNTS
export const getInventoryCounts = async () => {
  const res = await api.get('/api/inventory-counts')
  return res.data
}

// CREATE COUNT
export const createInventoryCount = async (data) => {
  const res = await api.post('/api/inventory-counts/create', data)
  return res.data
}