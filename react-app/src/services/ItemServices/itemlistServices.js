import api from '../../api'

// GET ALL
export const getItems = async () => {
  const res = await api.get('/api/items/getall')
  return res.data
}

// UPDATE
export const updateItem = async (id, data) => {
  const res = await api.put(`/api/items/${id}`, data)
  return res.data
}

// DELETE
export const deleteItem = async (id) => {
  const res = await api.delete(`/api/items/${id}`)
  return res.data
}