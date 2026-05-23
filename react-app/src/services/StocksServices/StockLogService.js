import api from '../../api'

// GET ALL MASTER DATA + LOGS
export const getStockLogData = async () => {
  const [items, warehouses, locations, logs] = await Promise.all([
    api.get('/api/items/getall'),
    api.get('/api/warehouses'),
    api.get('/api/locations/getall'),
    api.get('/api/stock-logs/getall')
  ])

  return {
    items: items.data,
    warehouses: warehouses.data,
    locations: locations.data,
    logs: logs.data
  }
}

// CREATE LOG
export const createStockLog = async (data) => {
  const res = await api.post('/api/stock-logs/create', data)
  return res.data
}