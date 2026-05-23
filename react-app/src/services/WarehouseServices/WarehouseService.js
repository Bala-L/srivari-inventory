import api from '../../api'

// CREATE WAREHOUSE
export const createWarehouse = async (data) => {
  const res = await api.post('/api/warehouses/create', data)
  return res.data
}