import api from '../../api'

const normalizeCategories = (payload) => {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.data)) return payload.data
  if (Array.isArray(payload?.content)) return payload.content
  if (Array.isArray(payload?.categories)) return payload.categories
  if (Array.isArray(payload?.items)) return payload.items
  return []
}

// ✅ Get all categories
export const getCategories = async () => {
  try {
    const res = await api.get('/api/categories/getall')
    return normalizeCategories(res.data)
  } catch (error) {
    console.error('Error fetching categories:', error)
    throw error
  }
}

// ✅ Create category
export const createCategory = async (data) => {
  try {
    const res = await api.post('/api/categories/create', data)
    return res.data
  } catch (error) {
    console.error('Error creating category:', error)
    throw error
  }
}
