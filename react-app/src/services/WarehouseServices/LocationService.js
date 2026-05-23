import api from '../../api'

// GET WAREHOUSES
export const getWarehouses = async () => {
  const res = await api.get('/api/warehouses')
  return res.data
}

// CREATE LOCATION
export const createLocation = async (data) => {
  const res = await api.post('/api/locations/create', data)
  return res.data
}