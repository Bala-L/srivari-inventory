import api from '../../api'

// GET ALL
export const getWarehouses = async () => {
  const res = await api.get('/api/warehouses')
  return res.data
}

// DELETE
export const deleteWarehouse = async (id) => {
  const res = await api.delete(`/api/warehouses/${id}`)
  return res.data
}

// UPDATE
export const updateWarehouse = async (id, data) => {
  const res = await api.put(`/api/warehouses/${id}`, data)
  return res.data
}