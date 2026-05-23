import api from '../../api'

// ✅ Get items (for dropdown)
export const getItems = async () => {
  try {
    const res = await api.get('/api/items/getall')
    return res.data
  } catch (error) {
    console.error('Error fetching items:', error)
    throw error
  }
}

// ✅ Create BOM
export const createBOM = async (data) => {
  try {
    const res = await api.post('/api/bom/create', data)
    return res.data
  } catch (error) {
    console.error('Error creating BOM:', error)
    throw error
  }
}